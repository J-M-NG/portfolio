import * as THREE from 'three';
import {
  applyMaterialTheme,
  buildDeskLamp,
  buildSculpture,
  createVitrineMaterials,
  type DeskLampHandle,
  type SculptureHandle,
  type VitrineItemInput,
} from './vitrine-sculptures';

export interface VitrineOptions {
  items: VitrineItemInput[];
  isDark: boolean;
  onSelect: (slug: string | null) => void;
  onPlayFeedback: (slug: string, status: string) => void;
  onToggleLamp: () => void;
  onHoverChange?: (slug: string | null) => void;
}

export interface VitrineController {
  inspect(slug: string): void;
  returnToShelf(): void;
  playActive(): string;
  flipUnderside(): void;
  resetRotation(): void;
  setStageFilter(stage: string): void;
  setTheme(isDark: boolean): void;
  highlightSlug(slug: string | null): void;
  destroy(): void;
}

const TOP_SHELF_Y = 1.04;
const BOTTOM_SHELF_Y = -1.24;
const SHELF_WIDTH = 8.4;
const SHELF_DEPTH = 1.92;
const SHELF_THICKNESS = 0.12;

const BASE_AZIMUTH = 0.42;
const BASE_ELEVATION = 0.34;
const CAMERA_DISTANCE = 18;
const INSPECT_SCALE = 1.75;
const FLIP_UNDERSIDE_PITCH = THREE.MathUtils.degToRad(122);

function createContactShadowTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(64, 64, 10, 64, 64, 60);
    grad.addColorStop(0, 'rgba(12, 15, 20, 0.38)');
    grad.addColorStop(0.55, 'rgba(12, 15, 20, 0.16)');
    grad.addColorStop(1, 'rgba(12, 15, 20, 0)');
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
  let hoveredLamp = false;
  let externalHighlightSlug: string | null = null;
  let currentStageFilter = 'all';
  let isDestroyed = false;

  // Scene & Renderer
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(isDark ? 0x0e1012 : 0xf5f6f8);

  const renderer = new THREE.WebGLRenderer({
    antialias: true,
    alpha: false,
    powerPreference: 'high-performance',
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = isDark ? 1.06 : 1.0;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.domElement.style.display = 'block';
  renderer.domElement.style.width = '100%';
  renderer.domElement.style.height = '100%';
  container.appendChild(renderer.domElement);
  container.style.touchAction = 'pan-y';

  // Orthographic (true isometric) camera
  const camera = new THREE.OrthographicCamera(-6, 6, 3.6, -3.6, 0.1, 60);
  const cameraTarget = new THREE.Vector3(0, 0.08, 0);

  const updateCameraFrustum = (width: number, height: number): void => {
    const safeW = Math.max(width, 1);
    const safeH = Math.max(height, 1);
    const aspect = safeW / safeH;

    // Guarantee the entire 2-tier vitrine (~9.8 wide x ~5.2 tall) stays cleanly framed
    const minHeight = 5.45;
    const minWidth = 10.2;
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
    container.clientHeight || 560,
  );

  // Lighting rig
  const hemiLight = new THREE.HemisphereLight(
    isDark ? 0x3b4658 : 0xf7f9fc,
    isDark ? 0x15171b : 0xd9d2c5,
    isDark ? 0.58 : 1.05,
  );
  scene.add(hemiLight);

  const keyLight = new THREE.DirectionalLight(
    isDark ? 0xbfd0e8 : 0xfffaf0,
    isDark ? 0.62 : 1.85,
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
    isDark ? 0x6f84a3 : 0xffffff,
    isDark ? 0.38 : 0.45,
  );
  rimLight.position.set(-8, 6, -7);
  scene.add(rimLight);

  // Shared PBR material palette
  const palette = createVitrineMaterials(isDark);

  // Architectural 2-tier gallery vitrine structure
  const vitrineGroup = new THREE.Group();
  vitrineGroup.name = 'vitrine-architecture';
  scene.add(vitrineGroup);

  const shelfMat = new THREE.MeshStandardMaterial({
    color: isDark ? 0x1b1e23 : 0xe8eaee,
    roughness: 0.84,
    metalness: 0.04,
  });
  const uprightMat = new THREE.MeshStandardMaterial({
    color: isDark ? 0x262b33 : 0x343a44,
    roughness: 0.72,
    metalness: 0.25,
  });
  const trimMat = new THREE.MeshStandardMaterial({
    color: isDark ? 0xcfa96c : 0xc6a164,
    roughness: 0.36,
    metalness: 0.8,
  });

  const architectureMaterials = [shelfMat, uprightMat, trimMat];

  const shelfYs = [TOP_SHELF_Y, BOTTOM_SHELF_Y];
  for (const sy of shelfYs) {
    const plank = new THREE.Mesh(
      new THREE.BoxGeometry(SHELF_WIDTH, SHELF_THICKNESS, SHELF_DEPTH),
      shelfMat,
    );
    plank.position.set(0, sy - SHELF_THICKNESS / 2, 0);
    plank.receiveShadow = true;
    plank.castShadow = true;
    vitrineGroup.add(plank);

    // Brushed brass front trim strip
    const brassTrim = new THREE.Mesh(
      new THREE.BoxGeometry(SHELF_WIDTH + 0.02, 0.028, 0.032),
      trimMat,
    );
    brassTrim.position.set(0, sy - SHELF_THICKNESS * 0.45, SHELF_DEPTH / 2 + 0.01);
    vitrineGroup.add(brassTrim);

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
    vitrineGroup.add(rearPost);

    // Side shelf support arms
    for (const sy of shelfYs) {
      const arm = new THREE.Mesh(
        new THREE.BoxGeometry(0.05, 0.05, SHELF_DEPTH * 0.86),
        uprightMat,
      );
      arm.position.set(xPos, sy - SHELF_THICKNESS - 0.02, -0.04);
      vitrineGroup.add(arm);
    }
  }

  // Desk lamp on top-left of upper shelf
  const deskLamp: DeskLampHandle = buildDeskLamp(palette, isDark);
  deskLamp.group.position.set(-3.32, TOP_SHELF_Y, 0.04);
  deskLamp.group.rotation.y = -0.18;
  scene.add(deskLamp.group);

  // Warm evening studio lights emanating from the desk lamp in dark mode
  deskLamp.group.updateMatrixWorld(true);
  const lampWorldPos = deskLamp.lightLocalPosition
    .clone()
    .applyMatrix4(deskLamp.group.matrixWorld);

  const lampPointLight = new THREE.PointLight(
    0xffb86c,
    isDark ? 9.5 : 0,
    15,
    1.55,
  );
  lampPointLight.position.copy(lampWorldPos);
  scene.add(lampPointLight);

  const lampSpotLight = new THREE.SpotLight(
    0xffbe73,
    isDark ? 14.5 : 0,
    17,
    Math.PI * 0.44,
    0.72,
    1.35,
  );
  lampSpotLight.position.copy(lampWorldPos);
  lampSpotLight.target.position.set(0.45, -0.35, 0.25);
  scene.add(lampSpotLight);
  scene.add(lampSpotLight.target);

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
      opacity: isDark ? 0.65 : 0.45,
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

  addContactShadow('desk-lamp', -3.32, TOP_SHELF_Y, 0.04, 0.56, 0.56);

  // Arrange projects and notes cleanly across the 2 tiers
  const projectItems = options.items.filter((i) => i.kind === 'project');
  const noteItems = options.items.filter((i) => i.kind === 'note').slice(0, 3);

  const sculptures: SculptureHandle[] = [];
  const sculptureMap = new Map<string, SculptureHandle>();

  // Top tier: first 3 project sculptures to the right of the desk lamp
  const topProjects = projectItems.slice(0, 3);
  const topSlots =
    topProjects.length === 1
      ? [0.6]
      : topProjects.length === 2
        ? [-0.6, 2.0]
        : [-1.15, 0.95, 3.05];

  topProjects.forEach((item, idx) => {
    const x = topSlots[idx] ?? 0;
    const homePos = new THREE.Vector3(x, TOP_SHELF_Y, 0.06);
    const handle = buildSculpture(item, palette, homePos, -0.14 + idx * 0.06);
    scene.add(handle.group);
    sculptures.push(handle);
    sculptureMap.set(handle.slug, handle);
    addContactShadow(handle.slug, x, TOP_SHELF_Y, 0.06, 0.82, 0.82);
  });

  // Bottom tier: remaining project sculptures on left/centre + up to 3 books on far right
  const bottomProjects = projectItems.slice(3);
  const hasBooks = noteItems.length > 0;
  const bottomStartX = -3.05;
  const bottomEndX = hasBooks ? 0.95 : 3.05;

  bottomProjects.forEach((item, idx) => {
    const t =
      bottomProjects.length <= 1
        ? 0.5
        : idx / (bottomProjects.length - 1);
    const x = bottomStartX + t * (bottomEndX - bottomStartX);
    const homePos = new THREE.Vector3(x, BOTTOM_SHELF_Y, 0.06);
    const handle = buildSculpture(item, palette, homePos, 0.08 - idx * 0.06);
    scene.add(handle.group);
    sculptures.push(handle);
    sculptureMap.set(handle.slug, handle);
    addContactShadow(handle.slug, x, BOTTOM_SHELF_Y, 0.06, 0.82, 0.82);
  });

  // Field Note hardcover books standing upright on far right of bottom tier
  const bookStartX = 2.68;
  const bookStep = 0.34;
  const bookYaws = [-0.08, 0.02, 0.09];
  noteItems.forEach((item, idx) => {
    const x = bookStartX + idx * bookStep;
    const homePos = new THREE.Vector3(x, BOTTOM_SHELF_Y, 0.08);
    const enriched: VitrineItemInput = {
      ...item,
      artefact: 'book',
      bookColourIndex: item.bookColourIndex ?? idx,
    };
    const handle = buildSculpture(
      enriched,
      palette,
      homePos,
      bookYaws[idx % bookYaws.length],
    );
    scene.add(handle.group);
    sculptures.push(handle);
    sculptureMap.set(handle.slug, handle);
    addContactShadow(handle.slug, x, BOTTOM_SHELF_Y, 0.08, 0.24, 0.44);
  });

  // Camera orbit & parallax state (Shelf Look-Around mode)
  let orbitAzimuth = BASE_AZIMUTH;
  let orbitElevation = BASE_ELEVATION;
  let targetOrbitAzimuth = BASE_AZIMUTH;
  let targetOrbitElevation = BASE_ELEVATION;
  let parallaxX = 0;
  let parallaxY = 0;

  // Inspect mode 360-degree rotation & inertia state
  let inspectRotY = 0.25;
  let inspectRotX = 0.14;
  let targetInspectRotY = 0.25;
  let targetInspectRotX = 0.14;
  let inspectVelY = 0;
  let inspectVelX = 0;
  let isUndersideFlipped = false;

  // Shelf background dim state
  let shelfOpacity = 1;

  // Per-sculpture smooth transition state
  const hoverElevations = new Map<string, number>();
  for (const s of sculptures) {
    hoverElevations.set(s.slug, 0);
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
    const inspecting = Boolean(activeSlug);
    vitrineGroup.visible = !inspecting;
    deskLamp.group.visible = !inspecting;
    for (const s of sculptures) {
      if (activeSlug) {
        s.group.visible = s.slug === activeSlug;
        s.setDimmed(false);
      } else if (!currentStageFilter || currentStageFilter === 'all') {
        s.group.visible = true;
        s.setDimmed(false);
      } else {
        s.group.visible = true;
        s.setDimmed(s.stage !== currentStageFilter);
      }
    }
  };

  const applyThemeVisuals = (): void => {
    scene.background = new THREE.Color(isDark ? 0x0e1012 : 0xf5f6f8);
    renderer.toneMappingExposure = isDark ? 1.08 : 1.0;

    hemiLight.color.setHex(isDark ? 0x3b4658 : 0xf7f9fc);
    hemiLight.groundColor.setHex(isDark ? 0x15171b : 0xd9d2c5);
    hemiLight.intensity = isDark ? 0.58 : 1.05;

    keyLight.color.setHex(isDark ? 0xbfd0e8 : 0xfffaf0);
    keyLight.intensity = isDark ? 0.62 : 1.85;

    rimLight.color.setHex(isDark ? 0x6f84a3 : 0xffffff);
    rimLight.intensity = isDark ? 0.38 : 0.45;

    shelfMat.color.setHex(isDark ? 0x1b1e23 : 0xe8eaee);
    uprightMat.color.setHex(isDark ? 0x262b33 : 0x343a44);
    trimMat.color.setHex(isDark ? 0xcfa96c : 0xc6a164);

    applyMaterialTheme(palette, isDark);
    deskLamp.syncTheme(isDark);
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

  const resolveHit = (
    clientX: number,
    clientY: number,
  ): { slug: string | null; isLamp: boolean } => {
    updatePointerNdc(clientX, clientY);
    raycaster.setFromCamera(pointerNdc, camera);

    const targets: THREE.Object3D[] = [deskLamp.group];
    for (const s of sculptures) {
      targets.push(s.group);
    }

    const hits = raycaster.intersectObjects(targets, true);
    for (const hit of hits) {
      let cur: THREE.Object3D | null = hit.object;
      while (cur) {
        if (cur.userData?.isDeskLamp) {
          return { slug: null, isLamp: true };
        }
        if (typeof cur.userData?.slug === 'string') {
          return { slug: cur.userData.slug, isLamp: false };
        }
        cur = cur.parent;
      }
    }
    return { slug: null, isLamp: false };
  };

  const setHovered = (slug: string | null, isLamp: boolean): void => {
    hoveredLamp = isLamp;
    if (hoveredSlug !== slug) {
      hoveredSlug = slug;
      options.onHoverChange?.(slug);
    }
    if (activeSlug) {
      container.style.cursor = isPointerDown ? 'grabbing' : 'grab';
    } else if (slug || isLamp) {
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
        isUndersideFlipped =
          Math.abs(
            ((targetInspectRotX % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2) -
              FLIP_UNDERSIDE_PITCH,
          ) < 0.7;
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

    if (!activeSlug && e.pointerType === 'mouse') {
      const hit = resolveHit(e.clientX, e.clientY);
      setHovered(hit.slug, hit.isLamp);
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
      if (activeSlug) {
        controller.playActive();
      } else {
        const hit = resolveHit(e.clientX, e.clientY);
        if (hit.isLamp) {
          deskLamp.pullChain();
          options.onToggleLamp();
        } else if (hit.slug) {
          controller.inspect(hit.slug);
          options.onSelect(hit.slug);
        }
      }
    }

    if (activeSlug) {
      container.style.cursor = 'grab';
    } else {
      const hit = resolveHit(e.clientX, e.clientY);
      setHovered(hit.slug, hit.isLamp);
    }
  };

  const onPointerLeave = (): void => {
    if (!isPointerDown && !activeSlug) {
      parallaxX = 0;
      parallaxY = 0;
      setHovered(null, false);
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
      activeSlug = slug;
      isUndersideFlipped = false;
      targetInspectRotY = 0.28;
      targetInspectRotX = 0.12;
      inspectRotY = 0.28;
      inspectRotX = 0.12;
      inspectVelX = 0;
      inspectVelY = 0;
      container.style.touchAction = 'none';
      container.style.cursor = 'grab';
      setHovered(null, false);
      applyDimmingState();
    },

    returnToShelf() {
      if (!activeSlug) return;
      activeSlug = null;
      isUndersideFlipped = false;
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

    flipUnderside() {
      if (!activeSlug) return;
      isUndersideFlipped = !isUndersideFlipped;
      inspectVelX = 0;
      inspectVelY = 0;
      targetInspectRotX = isUndersideFlipped ? FLIP_UNDERSIDE_PITCH : 0.12;
      if (isUndersideFlipped) {
        // Square up Y slightly so the engraved underside plate reads straight on
        targetInspectRotY = Math.round(targetInspectRotY / (Math.PI * 2)) * Math.PI * 2;
      }
    },

    resetRotation() {
      if (activeSlug) {
        isUndersideFlipped = false;
        inspectVelX = 0;
        inspectVelY = 0;
        targetInspectRotY = 0.28;
        targetInspectRotX = 0.12;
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
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();

      renderer.domElement.removeEventListener('pointerdown', onPointerDown);
      renderer.domElement.removeEventListener('pointermove', onPointerMove);
      renderer.domElement.removeEventListener('pointerup', onPointerUp);
      renderer.domElement.removeEventListener('pointercancel', onPointerUp);
      renderer.domElement.removeEventListener('pointerleave', onPointerLeave);

      disposeObjectResources(scene);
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

    // Lamp light smooth theme transition
    const lampEase = 1 - Math.exp(-dt * 6);
    const targetPointIntensity = isDark ? 9.5 : 0;
    const targetSpotIntensity = isDark ? 14.5 : 0;
    lampPointLight.intensity +=
      (targetPointIntensity - lampPointLight.intensity) * lampEase;
    lampSpotLight.intensity +=
      (targetSpotIntensity - lampSpotLight.intensity) * lampEase;

    deskLamp.update(dt, elapsed);

    // Subtle lamp hover bounce
    const targetLampY = hoveredLamp && !activeSlug ? TOP_SHELF_Y + 0.05 : TOP_SHELF_Y;
    deskLamp.group.position.y +=
      (targetLampY - deskLamp.group.position.y) * (1 - Math.exp(-dt * 12));

    // Recede shelf architecture smoothly during inspect mode
    const targetShelfOpacity = activeSlug ? 0.22 : 1;
    shelfOpacity += (targetShelfOpacity - shelfOpacity) * (1 - Math.exp(-dt * 8));
    const shelfTransparent = shelfOpacity < 0.99;
    for (const mat of architectureMaterials) {
      mat.opacity = shelfOpacity;
      mat.transparent = shelfTransparent;
      mat.depthWrite = !shelfTransparent;
    }

    // Update contact shadow discs
    for (const [key, disc] of shadowDiscs.entries()) {
      const mat = disc.material as THREE.MeshBasicMaterial;
      const baseAlpha = isDark ? 0.65 : 0.45;
      const targetAlpha =
        key === activeSlug ? 0 : activeSlug ? baseAlpha * 0.2 : baseAlpha;
      mat.opacity += (targetAlpha - mat.opacity) * (1 - Math.exp(-dt * 9));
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
      const rotEase = 1 - Math.exp(-dt * 10);
      inspectRotY += (targetInspectRotY - inspectRotY) * rotEase;
      inspectRotX += (targetInspectRotX - inspectRotX) * rotEase;
    }

    // Extract camera basis vectors for intuitive screen-space 360° inspection
    camera.getWorldDirection(tmpCamForward);
    tmpCamRight.setFromMatrixColumn(camera.matrixWorld, 0).normalize();
    tmpCamUp.setFromMatrixColumn(camera.matrixWorld, 1).normalize();

    // Place inspected sculpture squarely in front of the vitrine at viewport centre
    tmpWorldCenter
      .copy(cameraTarget)
      .addScaledVector(tmpCamForward, -5.2);

    // Update every sculpture's mechanism, fade, and shelf/inspect transform
    const moveEase = 1 - Math.exp(-dt * 8.5);

    for (const s of sculptures) {
      s.update(dt, elapsed);

      const isActive = s.slug === activeSlug;
      const isHighlighted =
        !activeSlug &&
        (s.slug === hoveredSlug || s.slug === externalHighlightSlug);

      const curHover = hoverElevations.get(s.slug) ?? 0;
      const nextHover = curHover + ((isHighlighted ? 0.095 : 0) - curHover) * (1 - Math.exp(-dt * 12));
      hoverElevations.set(s.slug, nextHover);

      if (isActive) {
        // Screen-space pitch around -camRight (so positive X reveals the underside plate)
        // combined with world-vertical spin around Y
        tmpQuatX.setFromAxisAngle(tmpCamRight, -inspectRotX);
        tmpQuatY.setFromAxisAngle(tmpCamUp, inspectRotY);
        tmpTargetQuat.copy(tmpQuatX).multiply(tmpQuatY);

        tmpLocalCenter.set(0, s.kind === 'note' ? 0.46 : 0.54, 0);
        tmpLocalCenter.multiplyScalar(INSPECT_SCALE).applyQuaternion(tmpTargetQuat);
        tmpTargetPos.copy(tmpWorldCenter).sub(tmpLocalCenter);
        tmpTargetScale.setScalar(INSPECT_SCALE);
      } else {
        tmpTargetPos.copy(s.homePosition);
        tmpTargetPos.y += nextHover;
        tmpTargetScale.setScalar(1);
        tmpTargetQuat.setFromAxisAngle(WORLD_UP, s.homeRotationY);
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
