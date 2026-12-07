import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import {
  applyMaterialTheme,
  buildSculpture,
  createVitrineMaterials,
  type SculptureHandle,
  type VitrineItemInput,
} from './vitrine-sculptures';

export interface VitrineOptions {
  items: VitrineItemInput[];
  isDark: boolean;
  onSelect: (slug: string | null) => void;
  onPlayFeedback: (slug: string, status: string) => void;
  onHoverChange?: (slug: string | null) => void;
}

export interface VitrineController {
  inspect(slug: string): void;
  returnToShelf(): void;
  playActive(): string;
  resetRotation(): void;
  setStageFilter(stage: string): void;
  setTheme(isDark: boolean): void;
  highlightSlug(slug: string | null): void;
  destroy(): void;
}

const TOP_SHELF_Y = 1.02;
const BOTTOM_SHELF_Y = -1.22;
const SHELF_WIDTH = 8.6;
const SHELF_DEPTH = 1.92;
const SHELF_THICKNESS = 0.12;

const BASE_AZIMUTH = 0.42;
const BASE_ELEVATION = 0.34;
const CAMERA_DISTANCE = 18;

function resolveStageBackgroundColor(isDark: boolean): string {
  try {
    const raw = getComputedStyle(document.documentElement)
      .getPropertyValue('--jm-colour-surface-sunken')
      .trim();
    if (raw) return raw;
  } catch {
    // Fallback if getComputedStyle is unavailable
  }
  return isDark ? '#0e1012' : '#eef0f4';
}

function createContactShadowTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(64, 64, 10, 64, 64, 60);
    grad.addColorStop(0, 'rgba(10, 12, 16, 0.38)');
    grad.addColorStop(0.55, 'rgba(10, 12, 16, 0.14)');
    grad.addColorStop(1, 'rgba(10, 12, 16, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 128, 128);
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

function disposeObjectResources(root: THREE.Object3D): void {
  const geometries = new Set<THREE.BufferGeometry>();
  const materials = new Set<THREE.Material>();
  const textures = new Set<THREE.Texture>();

  root.traverse((obj) => {
    if (obj instanceof THREE.Mesh || obj instanceof THREE.LineSegments) {
      if (obj.geometry) {
        geometries.add(obj.geometry);
      }
      const matList = Array.isArray(obj.material) ? obj.material : [obj.material];
      for (const mat of matList) {
        if (!mat) continue;
        materials.add(mat);
        if ('map' in mat && mat.map instanceof THREE.Texture) {
          textures.add(mat.map);
        }
        if ('emissiveMap' in mat && mat.emissiveMap instanceof THREE.Texture) {
          textures.add(mat.emissiveMap);
        }
      }
    }
  });

  for (const tex of textures) tex.dispose();
  for (const mat of materials) mat.dispose();
  for (const geo of geometries) geo.dispose();
}

export function createVitrineScene(
  container: HTMLElement,
  options: VitrineOptions,
): VitrineController {
  let isDark = options.isDark;
  let activeSlug: string | null = null;
  let hoveredSlug: string | null = null;
  let externalHighlightSlug: string | null = null;
  let currentStageFilter = 'all';
  let isDestroyed = false;

  // Scene & Renderer
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(resolveStageBackgroundColor(isDark));

  const renderer = new THREE.WebGLRenderer({
    antialias: true,
    alpha: false,
    powerPreference: 'high-performance',
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = isDark ? 1.18 : 1.0;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.domElement.style.display = 'block';
  renderer.domElement.style.width = '100%';
  renderer.domElement.style.height = '100%';
  container.appendChild(renderer.domElement);
  container.style.touchAction = 'pan-y';

  // Procedural studio reflection environment so metallic trims and obsidian bevels catch light
  const pmremGenerator = new THREE.PMREMGenerator(renderer);
  const envRT = pmremGenerator.fromScene(new RoomEnvironment(), 0.04);
  scene.environment = envRT.texture;
  scene.environmentIntensity = isDark ? 0.65 : 0.28;

  // Orthographic (true isometric) camera
  const camera = new THREE.OrthographicCamera(-6, 6, 3.6, -3.6, 0.1, 60);
  const cameraTarget = new THREE.Vector3(0, 0.08, 0);

  const updateCameraFrustum = (width: number, height: number): void => {
    const safeW = Math.max(width, 1);
    const safeH = Math.max(height, 1);
    const aspect = safeW / safeH;

    // Guarantee the entire 2-tier vitrine stays cleanly framed
    const minHeight = 5.45;
    const minWidth = 10.4;
    const frustumHeight = Math.max(minHeight, minWidth / aspect);
    const frustumWidth = frustumHeight * aspect;

    camera.left = -frustumWidth / 2;
    camera.right = frustumWidth / 2;
    camera.top = frustumHeight / 2;
    camera.bottom = -frustumHeight / 2;
    camera.updateProjectionMatrix();
    renderer.setSize(safeW, safeH, false);
  };

  updateCameraFrustum(
    container.clientWidth || 960,
    container.clientHeight || 460,
  );

  // Neutral gallery lighting rig calibrated for carved obsidian & smoked glass
  const hemiLight = new THREE.HemisphereLight(
    isDark ? 0x9eb4d4 : 0xf7f9fc,
    isDark ? 0x222936 : 0xd8dde6,
    isDark ? 1.35 : 1.1,
  );
  scene.add(hemiLight);

  const keyLight = new THREE.DirectionalLight(
    isDark ? 0xeef4ff : 0xffffff,
    isDark ? 2.25 : 1.9,
  );
  keyLight.position.set(7.5, 12.5, 8.5);
  keyLight.castShadow = true;
  keyLight.shadow.mapSize.width = 1024;
  keyLight.shadow.mapSize.height = 1024;
  keyLight.shadow.camera.near = 2;
  keyLight.shadow.camera.far = 30;
  keyLight.shadow.camera.left = -6.5;
  keyLight.shadow.camera.right = 6.5;
  keyLight.shadow.camera.top = 5.5;
  keyLight.shadow.camera.bottom = -5.5;
  keyLight.shadow.bias = -0.0005;
  scene.add(keyLight);

  const rimLight = new THREE.DirectionalLight(
    isDark ? 0xa4c6f2 : 0xeef4ff,
    isDark ? 1.55 : 0.75,
  );
  rimLight.position.set(-8, 6, -7);
  scene.add(rimLight);

  const fillLight = new THREE.DirectionalLight(
    isDark ? 0xc8dcf5 : 0xdbe6f5,
    isDark ? 0.95 : 0.3,
  );
  fillLight.position.set(-6, 3, 8);
  scene.add(fillLight);

  // Shared PBR material palette
  const palette = createVitrineMaterials(isDark);

  // Architectural 2-tier gallery vitrine structure
  const vitrineGroup = new THREE.Group();
  vitrineGroup.name = 'vitrine-architecture';
  scene.add(vitrineGroup);

  const shelfMat = new THREE.MeshStandardMaterial({
    color: isDark ? 0x3e4858 : 0xe2e6ec,
    emissive: new THREE.Color(isDark ? 0x10151d : 0x000000),
    emissiveIntensity: isDark ? 0.25 : 0,
    roughness: isDark ? 0.62 : 0.84,
    metalness: isDark ? 0.15 : 0.05,
  });
  const uprightMat = new THREE.MeshStandardMaterial({
    color: isDark ? 0x6d7a8f : 0x343a44,
    roughness: isDark ? 0.48 : 0.72,
    metalness: isDark ? 0.38 : 0.25,
  });
  const trimMat = new THREE.MeshStandardMaterial({
    color: isDark ? 0xc4d1e2 : 0xb0bac8,
    emissive: new THREE.Color(isDark ? 0x1b2432 : 0x000000),
    emissiveIntensity: isDark ? 0.3 : 0,
    roughness: 0.28,
    metalness: isDark ? 0.55 : 0.8,
  });
  const shelfEdgeMat = new THREE.LineBasicMaterial({
    color: isDark ? 0x9bb0cc : 0x4a5568,
    transparent: true,
    opacity: isDark ? 0.5 : 0.18,
  });

  const architectureMaterials = [shelfMat, uprightMat, trimMat];

  const addArchitectureEdges = (mesh: THREE.Mesh): void => {
    const edgesGeo = new THREE.EdgesGeometry(mesh.geometry, 25);
    const lines = new THREE.LineSegments(edgesGeo, shelfEdgeMat);
    lines.renderOrder = 2;
    mesh.add(lines);
  };

  const shelfYs = [TOP_SHELF_Y, BOTTOM_SHELF_Y];
  for (const sy of shelfYs) {
    const plank = new THREE.Mesh(
      new THREE.BoxGeometry(SHELF_WIDTH, SHELF_THICKNESS, SHELF_DEPTH),
      shelfMat,
    );
    plank.position.set(0, sy - SHELF_THICKNESS / 2, 0);
    plank.receiveShadow = true;
    plank.castShadow = true;
    addArchitectureEdges(plank);
    vitrineGroup.add(plank);

    // Anodised silver front trim strip
    const frontTrim = new THREE.Mesh(
      new THREE.BoxGeometry(SHELF_WIDTH + 0.02, 0.026, 0.03),
      trimMat,
    );
    frontTrim.position.set(0, sy - SHELF_THICKNESS * 0.45, SHELF_DEPTH / 2 + 0.01);
    vitrineGroup.add(frontTrim);

    // Subtle rear horizontal tie rail
    const backRail = new THREE.Mesh(
      new THREE.BoxGeometry(SHELF_WIDTH + 0.16, 0.04, 0.04),
      uprightMat,
    );
    backRail.position.set(0, sy - SHELF_THICKNESS - 0.03, -SHELF_DEPTH / 2 + 0.08);
    vitrineGroup.add(backRail);
  }

  // Minimal vertical side uprights flanking the shelves
  const uprightHeight = 4.15;
  const uprightCenterY = (TOP_SHELF_Y + BOTTOM_SHELF_Y) / 2 + 0.32;
  for (const side of [-1, 1]) {
    const xPos = side * (SHELF_WIDTH / 2 + 0.05);
    const rearPost = new THREE.Mesh(
      new THREE.BoxGeometry(0.065, uprightHeight, 0.065),
      uprightMat,
    );
    rearPost.position.set(xPos, uprightCenterY, -SHELF_DEPTH / 2 + 0.14);
    rearPost.castShadow = true;
    addArchitectureEdges(rearPost);
    vitrineGroup.add(rearPost);

    for (const sy of shelfYs) {
      const arm = new THREE.Mesh(
        new THREE.BoxGeometry(0.05, 0.05, SHELF_DEPTH * 0.86),
        uprightMat,
      );
      arm.position.set(xPos, sy - SHELF_THICKNESS - 0.02, -0.04);
      addArchitectureEdges(arm);
      vitrineGroup.add(arm);
    }
  }

  // Contact shadow helper
  const shadowTex = createContactShadowTexture();
  const shadowDiscs = new Map<string, THREE.Mesh>();

  const addContactShadow = (
    key: string,
    x: number,
    y: number,
    z: number,
    radiusX: number,
    radiusZ: number,
  ): void => {
    const mat = new THREE.MeshBasicMaterial({
      map: shadowTex,
      transparent: true,
      opacity: isDark ? 0.6 : 0.42,
      depthWrite: false,
    });
    const disc = new THREE.Mesh(
      new THREE.PlaneGeometry(radiusX * 2, radiusZ * 2),
      mat,
    );
    disc.rotation.x = -Math.PI / 2;
    disc.position.set(x, y + 0.004, z);
    vitrineGroup.add(disc);
    shadowDiscs.set(key, disc);
  };

  // Arrange project sculptures symmetrically across both vitrine tiers
  const projectItems = options.items;
  const computeTierSlots = (count: number): number[] => {
    if (count <= 0) return [];
    if (count === 1) return [0];
    if (count === 2) return [-1.4, 1.4];
    if (count === 3) return [-2.5, 0, 2.5];
    return Array.from({ length: count }, (_, idx) => -2.6 + (idx / (count - 1)) * 5.2);
  };

  const sculptures: SculptureHandle[] = [];
  const sculptureMap = new Map<string, SculptureHandle>();

  // Top tier: first 3 project sculptures centred symmetrically
  const topProjects = projectItems.slice(0, 3);
  const topSlots = computeTierSlots(topProjects.length);

  topProjects.forEach((item, idx) => {
    const x = topSlots[idx] ?? 0;
    const homePos = new THREE.Vector3(x, TOP_SHELF_Y, 0.06);
    const handle = buildSculpture(item, palette, homePos, -0.1 + idx * 0.06, isDark);
    scene.add(handle.group);
    sculptures.push(handle);
    sculptureMap.set(handle.slug, handle);
    addContactShadow(handle.slug, x, TOP_SHELF_Y, 0.06, 0.82, 0.82);
  });

  // Bottom tier: remaining project sculptures centred symmetrically
  const bottomProjects = projectItems.slice(3);
  const bottomSlots = computeTierSlots(bottomProjects.length);

  bottomProjects.forEach((item, idx) => {
    const x = bottomSlots[idx] ?? 0;
    const homePos = new THREE.Vector3(x, BOTTOM_SHELF_Y, 0.06);
    const handle = buildSculpture(item, palette, homePos, 0.08 - idx * 0.06, isDark);
    scene.add(handle.group);
    sculptures.push(handle);
    sculptureMap.set(handle.slug, handle);
    addContactShadow(handle.slug, x, BOTTOM_SHELF_Y, 0.06, 0.82, 0.82);
  });

  // Local luminous accent light that illuminates the selected sculpture
  const selectionLight = new THREE.PointLight(
    isDark ? 0x6cd0ff : 0x3a96ea,
    0,
    5.4,
    1.5,
  );
  scene.add(selectionLight);

  // Camera orbit & parallax state (Shelf Look-Around mode)
  let orbitAzimuth = BASE_AZIMUTH;
  let orbitElevation = BASE_ELEVATION;
  let targetOrbitAzimuth = BASE_AZIMUTH;
  let targetOrbitElevation = BASE_ELEVATION;
  let parallaxX = 0;
  let parallaxY = 0;

  // Inspect mode 360-degree rotation, entrance arc & inertia state
  let inspectRotY = 0.34;
  let inspectRotX = 0.16;
  let targetInspectRotY = 0.34;
  let targetInspectRotX = 0.16;
  let inspectVelY = 0;
  let inspectVelX = 0;
  let selectAnimTime = 1;
  let autoPlayTimer: ReturnType<typeof setTimeout> | null = null;

  // Shelf background opacity fade state
  let shelfOpacity = 1;

  // Per-sculpture smooth hover elevation (0..1 normalized progress)
  const hoverAmounts = new Map<string, number>();
  for (const s of sculptures) {
    hoverAmounts.set(s.slug, 0);
  }

  // Reusable math temporaries
  const raycaster = new THREE.Raycaster();
  const pointerNdc = new THREE.Vector2();
  const tmpCamForward = new THREE.Vector3();
  const tmpCamRight = new THREE.Vector3();
  const tmpCamUp = new THREE.Vector3();
  const tmpTargetPos = new THREE.Vector3();
  const tmpTargetScale = new THREE.Vector3();
  const tmpTargetQuat = new THREE.Quaternion();
  const tmpQuatX = new THREE.Quaternion();
  const tmpQuatY = new THREE.Quaternion();
  const tmpLocalCenter = new THREE.Vector3();
  const tmpWorldCenter = new THREE.Vector3();
  const WORLD_UP = new THREE.Vector3(0, 1, 0);

  const applyDimmingState = (): void => {
    if (!activeSlug) {
      vitrineGroup.visible = true;
    }
    for (const s of sculptures) {
      if (activeSlug) {
        if (s.slug === activeSlug) {
          s.group.visible = true;
          s.setOpacity(1);
          s.setGlow(1);
        } else {
          s.setOpacity(0);
          s.setGlow(0);
        }
      } else if (!currentStageFilter || currentStageFilter === 'all') {
        s.group.visible = true;
        s.setOpacity(1);
        s.setGlow(0);
      } else {
        s.group.visible = true;
        s.setDimmed(s.stage !== currentStageFilter);
        s.setGlow(0);
      }
    }
  };

  const applyThemeVisuals = (): void => {
    scene.background = new THREE.Color(resolveStageBackgroundColor(isDark));
    scene.environmentIntensity = isDark ? 0.65 : 0.28;
    renderer.toneMappingExposure = isDark ? 1.18 : 1.0;

    hemiLight.color.setHex(isDark ? 0x9eb4d4 : 0xf7f9fc);
    hemiLight.groundColor.setHex(isDark ? 0x222936 : 0xd8dde6);
    hemiLight.intensity = isDark ? 1.35 : 1.1;

    keyLight.color.setHex(isDark ? 0xeef4ff : 0xffffff);
    keyLight.intensity = isDark ? 2.25 : 1.9;

    rimLight.color.setHex(isDark ? 0xa4c6f2 : 0xeef4ff);
    rimLight.intensity = isDark ? 1.55 : 0.75;

    fillLight.color.setHex(isDark ? 0xc8dcf5 : 0xdbe6f5);
    fillLight.intensity = isDark ? 0.95 : 0.3;

    selectionLight.color.setHex(isDark ? 0x6cd0ff : 0x3a96ea);

    shelfMat.color.setHex(isDark ? 0x3e4858 : 0xe2e6ec);
    shelfMat.emissive.setHex(isDark ? 0x10151d : 0x000000);
    shelfMat.emissiveIntensity = isDark ? 0.25 : 0;
    shelfMat.roughness = isDark ? 0.62 : 0.84;
    shelfMat.metalness = isDark ? 0.15 : 0.05;

    uprightMat.color.setHex(isDark ? 0x6d7a8f : 0x343a44);
    uprightMat.roughness = isDark ? 0.48 : 0.72;
    uprightMat.metalness = isDark ? 0.38 : 0.25;

    trimMat.color.setHex(isDark ? 0xc4d1e2 : 0xb0bac8);
    trimMat.emissive.setHex(isDark ? 0x1b2432 : 0x000000);
    trimMat.emissiveIntensity = isDark ? 0.3 : 0;
    trimMat.metalness = isDark ? 0.55 : 0.8;

    shelfEdgeMat.color.setHex(isDark ? 0x9bb0cc : 0x4a5568);
    shelfEdgeMat.opacity = (isDark ? 0.5 : 0.18) * shelfOpacity;

    applyMaterialTheme(palette, isDark);
    for (const s of sculptures) {
      s.syncTheme(isDark);
    }
  };

  // Pointer interaction state
  let isPointerDown = false;
  let activePointerId: number | null = null;
  let lastPointerX = 0;
  let lastPointerY = 0;
  let dragDistance = 0;

  const updatePointerNdc = (clientX: number, clientY: number): void => {
    const rect = renderer.domElement.getBoundingClientRect();
    const w = Math.max(rect.width, 1);
    const h = Math.max(rect.height, 1);
    pointerNdc.x = ((clientX - rect.left) / w) * 2 - 1;
    pointerNdc.y = -((clientY - rect.top) / h) * 2 + 1;
  };

  const resolveHit = (clientX: number, clientY: number): string | null => {
    updatePointerNdc(clientX, clientY);
    raycaster.setFromCamera(pointerNdc, camera);

    const targets: THREE.Object3D[] = [];
    for (const s of sculptures) {
      if (s.group.visible) targets.push(s.group);
    }

    const hits = raycaster.intersectObjects(targets, true);
    for (const hit of hits) {
      let cur: THREE.Object3D | null = hit.object;
      while (cur) {
        if (typeof cur.userData?.slug === 'string') {
          return cur.userData.slug;
        }
        cur = cur.parent;
      }
    }
    return null;
  };

  const setHovered = (slug: string | null): void => {
    if (hoveredSlug !== slug) {
      hoveredSlug = slug;
      options.onHoverChange?.(slug);
    }
    if (activeSlug) {
      container.style.cursor = isPointerDown ? 'grabbing' : slug ? 'pointer' : 'grab';
    } else if (slug) {
      container.style.cursor = 'pointer';
    } else {
      container.style.cursor = isPointerDown ? 'grabbing' : 'grab';
    }
  };

  const onPointerDown = (e: PointerEvent): void => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    isPointerDown = true;
    activePointerId = e.pointerId;
    lastPointerX = e.clientX;
    lastPointerY = e.clientY;
    dragDistance = 0;

    if (activeSlug) {
      inspectVelX = 0;
      inspectVelY = 0;
      container.style.cursor = 'grabbing';
    }

    try {
      renderer.domElement.setPointerCapture(e.pointerId);
    } catch {
      // Ignore synthetic events without active pointer capture
    }
  };

  const onPointerMove = (e: PointerEvent): void => {
    updatePointerNdc(e.clientX, e.clientY);

    if (!activeSlug) {
      parallaxX = pointerNdc.x * 0.085;
      parallaxY = pointerNdc.y * 0.05;
    }

    if (isPointerDown && e.pointerId === activePointerId) {
      const dx = e.clientX - lastPointerX;
      const dy = e.clientY - lastPointerY;
      lastPointerX = e.clientX;
      lastPointerY = e.clientY;
      dragDistance += Math.hypot(dx, dy);

      if (activeSlug) {
        const rotDeltaY = dx * 0.01;
        const rotDeltaX = -dy * 0.01;
        targetInspectRotY += rotDeltaY;
        targetInspectRotX += rotDeltaX;
        inspectVelY = rotDeltaY * 32;
        inspectVelX = rotDeltaX * 32;
      } else {
        targetOrbitAzimuth = THREE.MathUtils.clamp(
          targetOrbitAzimuth - dx * 0.0055,
          BASE_AZIMUTH - 0.42,
          BASE_AZIMUTH + 0.42,
        );
        targetOrbitElevation = THREE.MathUtils.clamp(
          targetOrbitElevation + dy * 0.0045,
          0.16,
          0.62,
        );
      }
      return;
    }

    if (e.pointerType === 'mouse') {
      const hitSlug = resolveHit(e.clientX, e.clientY);
      setHovered(hitSlug);
    }
  };

  const onPointerUp = (e: PointerEvent): void => {
    if (!isPointerDown || e.pointerId !== activePointerId) return;
    isPointerDown = false;
    activePointerId = null;

    try {
      renderer.domElement.releasePointerCapture(e.pointerId);
    } catch {
      // Ignore if already released
    }

    const wasClick = dragDistance < 6;

    if (wasClick) {
      const hitSlug = resolveHit(e.clientX, e.clientY);
      if (activeSlug) {
        if (hitSlug === activeSlug) {
          controller.playActive();
        } else if (!hitSlug) {
          controller.returnToShelf();
          options.onSelect(null);
        }
      } else if (hitSlug) {
        controller.inspect(hitSlug);
        options.onSelect(hitSlug);
      }
    }

    const hoverSlug = resolveHit(e.clientX, e.clientY);
    setHovered(hoverSlug);
  };

  const onPointerLeave = (): void => {
    if (!isPointerDown && !activeSlug) {
      parallaxX = 0;
      parallaxY = 0;
      setHovered(null);
    }
  };

  renderer.domElement.addEventListener('pointerdown', onPointerDown);
  renderer.domElement.addEventListener('pointermove', onPointerMove);
  renderer.domElement.addEventListener('pointerup', onPointerUp);
  renderer.domElement.addEventListener('pointercancel', onPointerUp);
  renderer.domElement.addEventListener('pointerleave', onPointerLeave);

  const resizeObserver = new ResizeObserver((entries) => {
    for (const entry of entries) {
      const { width, height } = entry.contentRect;
      if (width > 0 && height > 0) {
        updateCameraFrustum(width, height);
      }
    }
  });
  resizeObserver.observe(container);

  // Public controller API
  const controller: VitrineController = {
    inspect(slug: string) {
      if (!sculptureMap.has(slug)) return;
      if (autoPlayTimer !== null) {
        clearTimeout(autoPlayTimer);
        autoPlayTimer = null;
      }
      activeSlug = slug;
      selectAnimTime = 0;
      // Dramatic presentation sweep: piece turns visibly toward viewer as it arcs forward
      inspectRotY = -0.95;
      inspectRotX = -0.14;
      targetInspectRotY = 0.34;
      targetInspectRotX = 0.16;
      inspectVelX = 0;
      inspectVelY = 0;
      container.style.touchAction = 'none';
      container.style.cursor = 'grab';
      setHovered(null);
      applyDimmingState();

      // Trigger the piece's signature mechanism right as it arrives in spotlight
      autoPlayTimer = setTimeout(() => {
        autoPlayTimer = null;
        if (!isDestroyed && activeSlug === slug) {
          controller.playActive();
        }
      }, 240);
    },

    returnToShelf() {
      if (autoPlayTimer !== null) {
        clearTimeout(autoPlayTimer);
        autoPlayTimer = null;
      }
      if (!activeSlug) return;
      activeSlug = null;
      selectAnimTime = 1;
      inspectVelX = 0;
      inspectVelY = 0;
      container.style.touchAction = 'pan-y';
      container.style.cursor = 'grab';
      applyDimmingState();
    },

    playActive(): string {
      if (!activeSlug) return '';
      const handle = sculptureMap.get(activeSlug);
      if (!handle) return '';
      const status = handle.play();
      options.onPlayFeedback(activeSlug, status);
      return status;
    },

    resetRotation() {
      if (activeSlug) {
        inspectVelX = 0;
        inspectVelY = 0;
        targetInspectRotY = 0.34;
        targetInspectRotX = 0.16;
      } else {
        targetOrbitAzimuth = BASE_AZIMUTH;
        targetOrbitElevation = BASE_ELEVATION;
      }
    },

    setStageFilter(stage: string) {
      currentStageFilter = stage || 'all';
      applyDimmingState();
    },

    setTheme(dark: boolean) {
      if (isDark === dark) return;
      isDark = dark;
      applyThemeVisuals();
    },

    highlightSlug(slug: string | null) {
      externalHighlightSlug = slug;
    },

    destroy() {
      if (isDestroyed) return;
      isDestroyed = true;
      if (autoPlayTimer !== null) {
        clearTimeout(autoPlayTimer);
        autoPlayTimer = null;
      }
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();

      renderer.domElement.removeEventListener('pointerdown', onPointerDown);
      renderer.domElement.removeEventListener('pointermove', onPointerMove);
      renderer.domElement.removeEventListener('pointerup', onPointerUp);
      renderer.domElement.removeEventListener('pointercancel', onPointerUp);
      renderer.domElement.removeEventListener('pointerleave', onPointerLeave);

      disposeObjectResources(scene);
      envRT.dispose();
      pmremGenerator.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    },
  };

  // Animation loop
  let rafId = 0;
  let lastTime = performance.now();
  let elapsed = 0;

  const animate = (now: number): void => {
    if (isDestroyed) return;
    rafId = requestAnimationFrame(animate);

    const dt = Math.min((now - lastTime) / 1000, 0.05);
    lastTime = now;
    elapsed += dt;

    if (activeSlug && selectAnimTime < 1) {
      selectAnimTime = Math.min(1, selectAnimTime + dt / 0.62);
    }

    // Smooth camera orbit / parallax
    const desiredAzimuth = activeSlug
      ? BASE_AZIMUTH
      : targetOrbitAzimuth + parallaxX;
    const desiredElevation = activeSlug
      ? BASE_ELEVATION
      : targetOrbitElevation + parallaxY;

    const camEase = 1 - Math.exp(-dt * 7.5);
    orbitAzimuth += (desiredAzimuth - orbitAzimuth) * camEase;
    orbitElevation += (desiredElevation - orbitElevation) * camEase;

    const cosElev = Math.cos(orbitElevation);
    camera.position.set(
      cameraTarget.x + Math.sin(orbitAzimuth) * cosElev * CAMERA_DISTANCE,
      cameraTarget.y + Math.sin(orbitElevation) * CAMERA_DISTANCE,
      cameraTarget.z + Math.cos(orbitAzimuth) * cosElev * CAMERA_DISTANCE,
    );
    camera.lookAt(cameraTarget);
    camera.updateMatrixWorld();

    // Smoothly fade shelf architecture during inspect mode instead of hard cutting
    const targetShelfOpacity = activeSlug ? 0 : 1;
    shelfOpacity += (targetShelfOpacity - shelfOpacity) * (1 - Math.exp(-dt * 10));
    const shelfTransparent = shelfOpacity < 0.99;
    vitrineGroup.visible = shelfOpacity > 0.02;
    for (const mat of architectureMaterials) {
      mat.opacity = shelfOpacity;
      mat.transparent = shelfTransparent;
      mat.depthWrite = !shelfTransparent;
    }
    shelfEdgeMat.opacity = (isDark ? 0.5 : 0.18) * shelfOpacity;

    // Update contact shadow discs
    for (const [key, disc] of shadowDiscs.entries()) {
      const mat = disc.material as THREE.MeshBasicMaterial;
      const baseAlpha = isDark ? 0.6 : 0.42;
      const targetAlpha = activeSlug ? 0 : baseAlpha;
      mat.opacity += (targetAlpha - mat.opacity) * (1 - Math.exp(-dt * 10));
    }

    // Update inspect mode rotational inertia
    if (activeSlug) {
      if (!isPointerDown) {
        targetInspectRotY += inspectVelY * dt;
        targetInspectRotX += inspectVelX * dt;
        const damping = Math.exp(-dt * 6.5);
        inspectVelY *= damping;
        inspectVelX *= damping;
      }
      const rotEase = 1 - Math.exp(-dt * 7.5);
      inspectRotY += (targetInspectRotY - inspectRotY) * rotEase;
      inspectRotX += (targetInspectRotX - inspectRotX) * rotEase;
    }

    // Extract camera basis vectors for intuitive screen-space 360-degree inspection
    camera.getWorldDirection(tmpCamForward);
    tmpCamRight.setFromMatrixColumn(camera.matrixWorld, 0).normalize();
    tmpCamUp.setFromMatrixColumn(camera.matrixWorld, 1).normalize();

    // Desktop split-spotlight: frame sculpture on the open left (~58%) when >= 820px wide
    const wideLayout = container.clientWidth >= 820;
    const activeScale = wideLayout ? 1.82 : 1.62;
    tmpWorldCenter
      .copy(cameraTarget)
      .addScaledVector(tmpCamForward, -5.2)
      .addScaledVector(tmpCamRight, wideLayout ? -2.0 : 0);

    // Position and pulse the local luminous accent light on the selected piece
    const targetLightIntensity = activeSlug
      ? (isDark ? 3.2 : 1.75) * (0.86 + 0.14 * Math.sin(elapsed * 3.1))
      : 0;
    selectionLight.intensity +=
      (targetLightIntensity - selectionLight.intensity) * (1 - Math.exp(-dt * 8));
    selectionLight.position
      .copy(tmpWorldCenter)
      .addScaledVector(tmpCamUp, 0.42)
      .addScaledVector(tmpCamForward, -1.35);

    // Parabolic entrance arc + subtle living float while inspected
    const entranceArc = activeSlug ? Math.sin(selectAnimTime * Math.PI) : 0;
    const livingBob = activeSlug ? Math.sin(elapsed * 2.2) * 0.045 * selectAnimTime : 0;
    const livingSway =
      activeSlug && !isPointerDown ? Math.sin(elapsed * 1.35) * 0.05 * selectAnimTime : 0;

    // Update every sculpture's mechanism, fade, glow, and shelf/inspect transform
    const moveEase = 1 - Math.exp(-dt * 7.5);

    for (const s of sculptures) {
      s.update(dt, elapsed);

      const isActive = s.slug === activeSlug;
      const isHighlighted =
        !activeSlug &&
        (s.slug === hoveredSlug || s.slug === externalHighlightSlug);

      const curHover = hoverAmounts.get(s.slug) ?? 0;
      const nextHover =
        curHover + ((isHighlighted ? 1 : 0) - curHover) * (1 - Math.exp(-dt * 12));
      hoverAmounts.set(s.slug, nextHover);

      if (!activeSlug) {
        s.setGlow(isHighlighted ? 0.42 : 0);
      } else if (!isActive) {
        s.group.visible = s.getOpacity() > 0.02;
      }

      if (isActive) {
        tmpQuatX.setFromAxisAngle(tmpCamRight, -inspectRotX);
        tmpQuatY.setFromAxisAngle(tmpCamUp, inspectRotY + livingSway);
        tmpTargetQuat.copy(tmpQuatX).multiply(tmpQuatY);

        const scaleWithPop = activeScale * (1 + entranceArc * 0.14);
        tmpLocalCenter.set(0, 0.54, 0);
        tmpLocalCenter.multiplyScalar(scaleWithPop).applyQuaternion(tmpTargetQuat);
        tmpTargetPos
          .copy(tmpWorldCenter)
          .addScaledVector(tmpCamUp, entranceArc * 0.72 + livingBob)
          .sub(tmpLocalCenter);
        tmpTargetScale.setScalar(scaleWithPop);
      } else {
        tmpTargetPos.copy(s.homePosition);
        tmpTargetPos.y += nextHover * 0.21;
        tmpTargetScale.setScalar(activeSlug ? 0.86 : 1 + nextHover * 0.08);
        tmpTargetQuat.setFromAxisAngle(
          WORLD_UP,
          s.homeRotationY + nextHover * 0.18,
        );
      }

      s.group.position.lerp(tmpTargetPos, moveEase);
      s.group.scale.lerp(tmpTargetScale, moveEase);
      s.group.quaternion.slerp(tmpTargetQuat, moveEase);
    }

    renderer.render(scene, camera);
  };

  rafId = requestAnimationFrame(animate);

  return controller;
}
