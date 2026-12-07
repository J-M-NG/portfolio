import * as THREE from 'three';

export type VitrineStage = 'idea' | 'prototype' | 'mvp' | 'live';

export type VitrineArtefact =
  | 'monoliths'
  | 'layers'
  | 'tiles'
  | 'dispatch'
  | 'prism'
  | 'arena';

export interface VitrineItemInput {
  slug: string;
  code?: string;
  title: string;
  stage: VitrineStage;
  artefact: VitrineArtefact;
}

export interface SculptureHandle {
  group: THREE.Group;
  slug: string;
  stage: VitrineStage;
  homePosition: THREE.Vector3;
  homeRotationY: number;
  play: () => string;
  update: (dt: number, elapsed: number) => void;
  setDimmed: (dimmed: boolean) => void;
  setOpacity: (alpha: number) => void;
  getOpacity: () => number;
  setGlow: (level: number) => void;
  syncTheme: (isDark: boolean) => void;
}

export interface VitrineMaterialPalette {
  obsidian: THREE.MeshStandardMaterial;
  graphite: THREE.MeshStandardMaterial;
  slate: THREE.MeshStandardMaterial;
  silver: THREE.MeshStandardMaterial;
  alabaster: THREE.MeshStandardMaterial;
  frostedGlass: THREE.MeshStandardMaterial;
  edgeRim: THREE.LineBasicMaterial;
  blueprintLine: THREE.LineDashedMaterial;
}

type MaterialKey =
  | 'obsidian'
  | 'graphite'
  | 'slate'
  | 'silver'
  | 'alabaster'
  | 'frostedGlass'
  | 'edgeRim'
  | 'blueprintLine';

export function createVitrineMaterials(isDark: boolean): VitrineMaterialPalette {
  const palette: VitrineMaterialPalette = {
    obsidian: new THREE.MeshStandardMaterial({
      color: 0x171a20,
      roughness: 0.74,
      metalness: 0.16,
    }),
    graphite: new THREE.MeshStandardMaterial({
      color: 0x2c323c,
      roughness: 0.54,
      metalness: 0.38,
    }),
    slate: new THREE.MeshStandardMaterial({
      color: 0x232830,
      roughness: 0.82,
      metalness: 0.12,
    }),
    silver: new THREE.MeshStandardMaterial({
      color: 0xbcc6d4,
      roughness: 0.26,
      metalness: 0.82,
    }),
    alabaster: new THREE.MeshStandardMaterial({
      color: 0xebeef2,
      roughness: 0.68,
      metalness: 0.05,
    }),
    frostedGlass: new THREE.MeshStandardMaterial({
      color: 0xd8e2f0,
      transparent: true,
      opacity: 0.46,
      roughness: 0.2,
      metalness: 0.12,
      depthWrite: false,
    }),
    edgeRim: new THREE.LineBasicMaterial({
      color: 0x0f1216,
      transparent: true,
      opacity: 0.2,
    }),
    blueprintLine: new THREE.LineDashedMaterial({
      color: 0x5c6675,
      dashSize: 0.08,
      gapSize: 0.055,
      transparent: true,
      opacity: 0.9,
    }),
  };

  applyMaterialTheme(palette, isDark);
  return palette;
}

export function applyMaterialTheme(
  palette: VitrineMaterialPalette,
  isDark: boolean,
): void {
  if (isDark) {
    palette.obsidian.color.setHex(0x1f2530);
    palette.obsidian.emissive.setHex(0x0a0e14);
    palette.obsidian.emissiveIntensity = 0.24;
    palette.obsidian.roughness = 0.78;
    palette.obsidian.metalness = 0.08;

    palette.graphite.color.setHex(0x3c4657);
    palette.graphite.emissive.setHex(0x0e141c);
    palette.graphite.emissiveIntensity = 0.2;
    palette.graphite.roughness = 0.64;
    palette.graphite.metalness = 0.18;

    palette.slate.color.setHex(0x28303d);
    palette.slate.emissive.setHex(0x0b0f16);
    palette.slate.emissiveIntensity = 0.2;
    palette.slate.roughness = 0.84;
    palette.slate.metalness = 0.06;

    palette.silver.color.setHex(0xd6dfec);
    palette.silver.emissive.setHex(0x1b2430);
    palette.silver.emissiveIntensity = 0.22;
    palette.silver.roughness = 0.4;
    palette.silver.metalness = 0.42;

    palette.alabaster.color.setHex(0xe2e8f0);
    palette.alabaster.emissive.setHex(0x141a22);
    palette.alabaster.emissiveIntensity = 0.14;

    palette.frostedGlass.color.setHex(0xa2bcdc);
    palette.frostedGlass.emissive.setHex(0x1b2738);
    palette.frostedGlass.emissiveIntensity = 0.22;
    palette.frostedGlass.opacity = 0.52;
    palette.frostedGlass.roughness = 0.38;

    palette.edgeRim.color.setHex(0xe4edf9);
    palette.edgeRim.opacity = 0.5;

    palette.blueprintLine.color.setHex(0xaac0dc);
  } else {
    palette.obsidian.color.setHex(0x171a20);
    palette.obsidian.emissive.setHex(0x000000);
    palette.obsidian.emissiveIntensity = 0;
    palette.obsidian.roughness = 0.8;
    palette.obsidian.metalness = 0.12;

    palette.graphite.color.setHex(0x2c323c);
    palette.graphite.emissive.setHex(0x000000);
    palette.graphite.emissiveIntensity = 0;
    palette.graphite.roughness = 0.64;
    palette.graphite.metalness = 0.28;

    palette.slate.color.setHex(0x232830);
    palette.slate.emissive.setHex(0x000000);
    palette.slate.emissiveIntensity = 0;
    palette.slate.roughness = 0.86;
    palette.slate.metalness = 0.08;

    palette.silver.color.setHex(0xbcc6d4);
    palette.silver.emissive.setHex(0x000000);
    palette.silver.emissiveIntensity = 0;
    palette.silver.roughness = 0.34;
    palette.silver.metalness = 0.65;

    palette.alabaster.color.setHex(0xebeef2);
    palette.alabaster.emissive.setHex(0x000000);
    palette.alabaster.emissiveIntensity = 0;

    palette.frostedGlass.color.setHex(0xd8e2f0);
    palette.frostedGlass.emissive.setHex(0x000000);
    palette.frostedGlass.emissiveIntensity = 0;
    palette.frostedGlass.opacity = 0.46;
    palette.frostedGlass.roughness = 0.28;

    palette.edgeRim.color.setHex(0x0f1216);
    palette.edgeRim.opacity = 0.2;

    palette.blueprintLine.color.setHex(0x5c6675);
  }
}

interface ScopedMaterials {
  get: <T extends THREE.Material>(key: MaterialKey) => T;
  getGlowAccent: () => THREE.MeshStandardMaterial;
  getGlowGlass: () => THREE.MeshStandardMaterial;
  addCustom: (material: THREE.Material) => void;
  addGlowScreen: (material: THREE.MeshStandardMaterial) => void;
  setDimmed: (dimmed: boolean) => void;
  setTargetOpacity: (alpha: number) => void;
  getOpacity: () => number;
  setGlowTarget: (level: number) => void;
  syncFromPalette: (palette: VitrineMaterialPalette, isDark: boolean) => void;
  updateFade: (dt: number, elapsed: number) => void;
}

const GLOW_COLOR_DARK = new THREE.Color(0xbce8ff);
const GLOW_EMISSIVE_DARK = new THREE.Color(0x56c8ff);
const GLOW_COLOR_LIGHT = new THREE.Color(0x3a96ea);
const GLOW_EMISSIVE_LIGHT = new THREE.Color(0x1f7ee0);

const GLASS_GLOW_COLOR_DARK = new THREE.Color(0x9ed8ff);
const GLASS_GLOW_EMISSIVE_DARK = new THREE.Color(0x52c2ff);
const GLASS_GLOW_COLOR_LIGHT = new THREE.Color(0x4ba3f0);
const GLASS_GLOW_EMISSIVE_LIGHT = new THREE.Color(0x2884e0);

function createScopedMaterials(
  palette: VitrineMaterialPalette,
  initialDark = false,
): ScopedMaterials {
  const clones = new Map<MaterialKey, THREE.Material>();
  const baseOpacities = new Map<MaterialKey, number>();
  const customMaterials: THREE.Material[] = [];
  const glowScreens: THREE.MeshStandardMaterial[] = [];

  let glowAccentMat: THREE.MeshStandardMaterial | null = null;
  let glowGlassMat: THREE.MeshStandardMaterial | null = null;

  let isDarkTheme = initialDark;
  let targetOpacity = 1;
  let currentOpacity = 1;
  let targetGlow = 0;
  let currentGlow = 0;

  const lookupSource = (key: MaterialKey): THREE.Material => {
    switch (key) {
      case 'obsidian':
        return palette.obsidian;
      case 'graphite':
        return palette.graphite;
      case 'slate':
        return palette.slate;
      case 'silver':
        return palette.silver;
      case 'alabaster':
        return palette.alabaster;
      case 'frostedGlass':
        return palette.frostedGlass;
      case 'edgeRim':
        return palette.edgeRim;
      case 'blueprintLine':
        return palette.blueprintLine;
    }
  };

  const applyOpacity = (alpha: number): void => {
    const isDimming = alpha < 0.99;
    for (const [key, mat] of clones.entries()) {
      const baseAlpha = baseOpacities.get(key) ?? 1;
      const inherentlyTransparent =
        key === 'frostedGlass' || key === 'edgeRim' || key === 'blueprintLine';
      mat.opacity = baseAlpha * alpha;
      mat.transparent = inherentlyTransparent || isDimming;
      if ('depthWrite' in mat) {
        mat.depthWrite = key === 'frostedGlass' ? false : !isDimming;
      }
    }
    if (glowAccentMat) {
      glowAccentMat.opacity = alpha;
      glowAccentMat.transparent = isDimming;
      glowAccentMat.depthWrite = !isDimming;
    }
    if (glowGlassMat) {
      const baseGlassAlpha = palette.frostedGlass.opacity;
      const boosted = THREE.MathUtils.lerp(baseGlassAlpha, 0.8, currentGlow);
      glowGlassMat.opacity = boosted * alpha;
      glowGlassMat.transparent = true;
      glowGlassMat.depthWrite = false;
    }
    for (const mat of customMaterials) {
      mat.opacity = alpha;
      mat.transparent = isDimming;
      if ('depthWrite' in mat) {
        mat.depthWrite = !isDimming;
      }
    }
  };

  const applyGlow = (level: number, elapsed: number): void => {
    const pulse = level > 0.5 ? 0.86 + 0.14 * Math.sin(elapsed * 3.1) : 1;
    const effective = level * pulse;

    if (glowAccentMat) {
      const restColor = palette.silver.color;
      const targetColor = isDarkTheme ? GLOW_COLOR_DARK : GLOW_COLOR_LIGHT;
      glowAccentMat.color.copy(restColor).lerp(targetColor, Math.min(1, effective * 1.15));

      const restEmissive = palette.silver.emissive;
      const targetEmissive = isDarkTheme ? GLOW_EMISSIVE_DARK : GLOW_EMISSIVE_LIGHT;
      glowAccentMat.emissive.copy(restEmissive).lerp(targetEmissive, effective);
      glowAccentMat.emissiveIntensity =
        palette.silver.emissiveIntensity + effective * (isDarkTheme ? 2.35 : 1.5);
      glowAccentMat.roughness = THREE.MathUtils.lerp(0.26, 0.18, effective);
    }

    if (glowGlassMat) {
      const restColor = palette.frostedGlass.color;
      const targetColor = isDarkTheme ? GLASS_GLOW_COLOR_DARK : GLASS_GLOW_COLOR_LIGHT;
      glowGlassMat.color.copy(restColor).lerp(targetColor, Math.min(1, effective * 1.1));

      const restEmissive = palette.frostedGlass.emissive;
      const targetEmissive = isDarkTheme ? GLASS_GLOW_EMISSIVE_DARK : GLASS_GLOW_EMISSIVE_LIGHT;
      glowGlassMat.emissive.copy(restEmissive).lerp(targetEmissive, effective);
      glowGlassMat.emissiveIntensity =
        palette.frostedGlass.emissiveIntensity + effective * (isDarkTheme ? 1.85 : 1.15);

      const baseGlassAlpha = palette.frostedGlass.opacity;
      glowGlassMat.opacity =
        THREE.MathUtils.lerp(baseGlassAlpha, 0.8, effective) * currentOpacity;
    }

    for (const screen of glowScreens) {
      screen.emissiveIntensity = effective * (isDarkTheme ? 0.88 : 0.48);
    }
  };

  return {
    get<T extends THREE.Material>(key: MaterialKey): T {
      let cloned = clones.get(key);
      if (!cloned) {
        const src = lookupSource(key);
        cloned = src.clone();
        clones.set(key, cloned);
        baseOpacities.set(key, src.opacity);
      }
      return cloned as T;
    },
    getGlowAccent(): THREE.MeshStandardMaterial {
      if (!glowAccentMat) {
        glowAccentMat = palette.silver.clone();
      }
      return glowAccentMat;
    },
    getGlowGlass(): THREE.MeshStandardMaterial {
      if (!glowGlassMat) {
        glowGlassMat = palette.frostedGlass.clone();
      }
      return glowGlassMat;
    },
    addCustom(material: THREE.Material) {
      customMaterials.push(material);
    },
    addGlowScreen(material: THREE.MeshStandardMaterial) {
      glowScreens.push(material);
    },
    setDimmed(dimmed: boolean) {
      targetOpacity = dimmed ? 0.22 : 1;
    },
    setTargetOpacity(alpha: number) {
      targetOpacity = alpha;
    },
    getOpacity() {
      return currentOpacity;
    },
    setGlowTarget(level: number) {
      targetGlow = Math.max(0, Math.min(1, level));
    },
    syncFromPalette(sourcePalette: VitrineMaterialPalette, dark: boolean) {
      isDarkTheme = dark;
      for (const [key, mat] of clones.entries()) {
        const src = lookupSource(key);
        baseOpacities.set(key, src.opacity);

        if (
          mat instanceof THREE.MeshStandardMaterial &&
          src instanceof THREE.MeshStandardMaterial
        ) {
          mat.color.copy(src.color);
          mat.emissive.copy(src.emissive);
          mat.emissiveIntensity = src.emissiveIntensity;
          mat.roughness = src.roughness;
          mat.metalness = src.metalness;
        } else if (
          mat instanceof THREE.LineBasicMaterial &&
          src instanceof THREE.LineBasicMaterial
        ) {
          mat.color.copy(src.color);
        } else if (
          mat instanceof THREE.LineDashedMaterial &&
          src instanceof THREE.LineDashedMaterial
        ) {
          mat.color.copy(src.color);
        }
      }
      applyOpacity(currentOpacity);
      applyGlow(currentGlow, 0);
      void sourcePalette;
    },
    updateFade(dt: number, elapsed: number) {
      if (Math.abs(currentOpacity - targetOpacity) >= 0.002) {
        const step = 1 - Math.exp(-dt * 11);
        currentOpacity += (targetOpacity - currentOpacity) * step;
        applyOpacity(currentOpacity);
      } else if (currentOpacity !== targetOpacity) {
        currentOpacity = targetOpacity;
        applyOpacity(currentOpacity);
      }

      if (Math.abs(currentGlow - targetGlow) >= 0.002 || currentGlow > 0.5) {
        const glowStep = 1 - Math.exp(-dt * 8.5);
        currentGlow += (targetGlow - currentGlow) * glowStep;
        if (Math.abs(currentGlow - targetGlow) < 0.002) {
          currentGlow = targetGlow;
        }
        applyGlow(currentGlow, elapsed);
      }
    },
  };
}

function addCrispEdges(
  mesh: THREE.Mesh,
  scoped: ScopedMaterials,
  thresholdAngle = 24,
): void {
  const edgeMat = scoped.get<THREE.LineBasicMaterial>('edgeRim');
  const edgesGeo = new THREE.EdgesGeometry(mesh.geometry, thresholdAngle);
  const lines = new THREE.LineSegments(edgesGeo, edgeMat);
  lines.renderOrder = 3;
  mesh.add(lines);

  const frosted = scoped.get<THREE.MeshStandardMaterial>('frostedGlass');
  if (mesh.material === frosted) {
    mesh.renderOrder = 2;
  }
}

function enableShadows(obj: THREE.Object3D, cast = true, receive = true): void {
  obj.traverse((child) => {
    if (child instanceof THREE.Mesh) {
      const mat = child.material;
      const isTranslucent =
        mat instanceof THREE.MeshStandardMaterial && mat.transparent;
      child.castShadow = isTranslucent ? false : cast;
      child.receiveShadow = receive;
    }
  });
}

function buildStagePlinth(
  group: THREE.Group,
  scoped: ScopedMaterials,
  item: VitrineItemInput,
): number {
  if (item.stage === 'live') {
    const plinthHeight = 0.15;
    const slateMat = scoped.get<THREE.MeshStandardMaterial>('slate');
    const silverMat = scoped.get<THREE.MeshStandardMaterial>('silver');

    const base = new THREE.Mesh(
      new THREE.BoxGeometry(1.24, plinthHeight, 1.24),
      slateMat,
    );
    base.position.y = plinthHeight / 2;
    addCrispEdges(base, scoped);
    group.add(base);

    const inlay = new THREE.Mesh(
      new THREE.BoxGeometry(1.254, 0.022, 1.254),
      silverMat,
    );
    inlay.position.y = plinthHeight * 0.52;
    group.add(inlay);

    const cap = new THREE.Mesh(
      new THREE.BoxGeometry(1.16, 0.018, 1.16),
      slateMat,
    );
    cap.position.y = plinthHeight + 0.009;
    addCrispEdges(cap, scoped);
    group.add(cap);

    return plinthHeight + 0.018;
  }

  if (item.stage === 'mvp') {
    const plinthHeight = 0.08;
    const slateMat = scoped.get<THREE.MeshStandardMaterial>('slate');

    const slab = new THREE.Mesh(
      new THREE.BoxGeometry(1.18, plinthHeight, 1.18),
      slateMat,
    );
    slab.position.y = plinthHeight / 2;
    addCrispEdges(slab, scoped);
    group.add(slab);

    return plinthHeight;
  }

  // prototype / idea: dashed wireframe blueprint base resting directly on the shelf
  const plinthHeight = 0.055;
  const lineMat = scoped.get<THREE.LineDashedMaterial>('blueprintLine');
  const boxGeo = new THREE.BoxGeometry(1.16, plinthHeight, 1.16);
  const edgesGeo = new THREE.EdgesGeometry(boxGeo);
  boxGeo.dispose();

  const wireBase = new THREE.LineSegments(edgesGeo, lineMat);
  wireBase.computeLineDistances();
  wireBase.position.y = plinthHeight / 2;
  group.add(wireBase);

  const padMat = scoped.get<THREE.MeshStandardMaterial>('slate');
  const pad = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.012, 0.9), padMat);
  pad.position.y = 0.006;
  group.add(pad);

  return plinthHeight;
}

function buildMonolithsSculpture(
  group: THREE.Group,
  scoped: ScopedMaterials,
  topY: number,
): { play: () => string; update: (dt: number, elapsed: number) => void } {
  const obsidian = scoped.get<THREE.MeshStandardMaterial>('obsidian');
  const graphite = scoped.get<THREE.MeshStandardMaterial>('graphite');
  const alabaster = scoped.get<THREE.MeshStandardMaterial>('alabaster');
  const frosted = scoped.get<THREE.MeshStandardMaterial>('frostedGlass');
  const glowAccent = scoped.getGlowAccent();

  // Tall obsidian sidebar column with luminous token seam
  const col = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.88, 0.36), obsidian);
  col.position.set(-0.22, topY + 0.44, -0.16);
  addCrispEdges(col, scoped);
  group.add(col);

  const colBand = new THREE.Mesh(new THREE.BoxGeometry(0.376, 0.026, 0.376), glowAccent);
  colBand.position.set(-0.22, topY + 0.66, -0.16);
  group.add(colBand);

  // Horizontal alabaster foundation bar
  const bridge = new THREE.Mesh(
    new THREE.BoxGeometry(0.74, 0.26, 0.32),
    alabaster,
  );
  bridge.position.set(0.02, topY + 0.13, 0.22);
  addCrispEdges(bridge, scoped);
  group.add(bridge);

  // Stepped brushed graphite card block
  const midBlock = new THREE.Mesh(
    new THREE.BoxGeometry(0.38, 0.52, 0.36),
    graphite,
  );
  midBlock.position.set(0.22, topY + 0.26, -0.16);
  addCrispEdges(midBlock, scoped);
  group.add(midBlock);

  // Interlocking frosted smoked-glass keystone block with glowing inner token core
  const keystoneGroup = new THREE.Group();
  const restY = topY + 0.52;
  keystoneGroup.position.set(0.04, restY, 0.02);

  const keystoneShell = new THREE.Mesh(
    new THREE.BoxGeometry(0.34, 0.34, 0.34),
    frosted,
  );
  keystoneShell.position.y = 0.17;
  addCrispEdges(keystoneShell, scoped);
  keystoneGroup.add(keystoneShell);

  const keystoneCore = new THREE.Mesh(
    new THREE.BoxGeometry(0.18, 0.18, 0.18),
    glowAccent,
  );
  keystoneCore.position.y = 0.17;
  addCrispEdges(keystoneCore, scoped);
  keystoneGroup.add(keystoneCore);

  const dowel = new THREE.Mesh(
    new THREE.CylinderGeometry(0.04, 0.04, 0.22, 16),
    obsidian,
  );
  dowel.position.y = -0.09;
  keystoneGroup.add(dowel);

  group.add(keystoneGroup);

  let expanded = false;
  let liftProgress = 0;

  return {
    play() {
      expanded = !expanded;
      return expanded ? 'Tokens expanded' : 'Tokens locked';
    },
    update(dt: number, elapsed: number) {
      const target = expanded ? 1 : 0;
      liftProgress += (target - liftProgress) * (1 - Math.exp(-dt * 8));
      const hover = expanded ? Math.sin(elapsed * 2.2) * 0.015 * liftProgress : 0;
      keystoneGroup.position.y = restY + liftProgress * 0.34 + hover;
      keystoneGroup.rotation.y = liftProgress * (Math.PI / 4);
    },
  };
}

function buildLayersSculpture(
  group: THREE.Group,
  scoped: ScopedMaterials,
  topY: number,
): { play: () => string; update: (dt: number, elapsed: number) => void } {
  const obsidian = scoped.get<THREE.MeshStandardMaterial>('obsidian');
  const graphite = scoped.get<THREE.MeshStandardMaterial>('graphite');
  const frosted = scoped.get<THREE.MeshStandardMaterial>('frostedGlass');
  const glowAccent = scoped.getGlowAccent();

  // Slight backward architectural lean for crisp isometric reading
  const stackPivot = new THREE.Group();
  stackPivot.position.set(0, topY + 0.08, 0);
  stackPivot.rotation.x = -0.16;
  group.add(stackPivot);

  // Layer 1: Obsidian viewport frame slab
  const baseSlab = new THREE.Group();
  const baseMesh = new THREE.Mesh(new THREE.BoxGeometry(0.86, 0.1, 0.72), obsidian);
  addCrispEdges(baseMesh, scoped);
  baseSlab.add(baseMesh);

  const headerBar = new THREE.Mesh(
    new THREE.BoxGeometry(0.76, 0.028, 0.07),
    glowAccent,
  );
  headerBar.position.set(0, 0.062, -0.26);
  addCrispEdges(headerBar, scoped);
  baseSlab.add(headerBar);

  baseSlab.position.set(0, 0.08, 0.04);
  stackPivot.add(baseSlab);

  // Layer 2: Smoked frosted glass UI canvas plane with glowing grid trim
  const glassSlab = new THREE.Group();
  const glassMesh = new THREE.Mesh(new THREE.BoxGeometry(0.78, 0.06, 0.62), frosted);
  addCrispEdges(glassMesh, scoped);
  glassSlab.add(glassMesh);

  const gridLineX = new THREE.Mesh(
    new THREE.BoxGeometry(0.7, 0.016, 0.02),
    glowAccent,
  );
  gridLineX.position.set(0, 0.036, 0);
  glassSlab.add(gridLineX);

  const gridLineZ = new THREE.Mesh(
    new THREE.BoxGeometry(0.02, 0.016, 0.54),
    glowAccent,
  );
  gridLineZ.position.set(-0.12, 0.036, 0);
  glassSlab.add(gridLineZ);

  glassSlab.position.set(0, 0.28, 0);
  stackPivot.add(glassSlab);

  // Layer 3: Graphite specimen rail carrying 3 miniature obsidian/luminous blocks
  const railSlab = new THREE.Group();
  const railMesh = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.075, 0.5), graphite);
  addCrispEdges(railMesh, scoped);
  railSlab.add(railMesh);

  const specimenOffsets = [-0.2, 0, 0.2];
  const specimenHeights = [0.22, 0.3, 0.18];
  specimenOffsets.forEach((sx, idx) => {
    const h = specimenHeights[idx];
    const spec = new THREE.Mesh(
      new THREE.BoxGeometry(0.13, h, 0.13),
      idx === 1 ? glowAccent : obsidian,
    );
    spec.position.set(sx, 0.038 + h / 2, 0);
    addCrispEdges(spec, scoped);
    railSlab.add(spec);
  });

  railSlab.position.set(0, 0.48, -0.04);
  stackPivot.add(railSlab);

  let exploded = false;
  let progress = 0;

  return {
    play() {
      exploded = !exploded;
      return exploded ? 'Exploded view' : 'Assembled view';
    },
    update(dt: number, elapsed: number) {
      const target = exploded ? 1 : 0;
      progress += (target - progress) * (1 - Math.exp(-dt * 7.5));
      const floatWave = exploded ? Math.sin(elapsed * 2.0) * 0.012 * progress : 0;

      baseSlab.position.set(0, 0.08 + progress * 0.02, 0.04 + progress * 0.14);
      glassSlab.position.set(0, 0.28 + progress * 0.24 + floatWave * 0.5, progress * 0.02);
      railSlab.position.set(0, 0.48 + progress * 0.48 + floatWave, -0.04 - progress * 0.12);
    },
  };
}

function buildTilesSculpture(
  group: THREE.Group,
  scoped: ScopedMaterials,
  topY: number,
): { play: () => string; update: (dt: number, elapsed: number) => void } {
  const obsidian = scoped.get<THREE.MeshStandardMaterial>('obsidian');
  const graphite = scoped.get<THREE.MeshStandardMaterial>('graphite');
  const alabaster = scoped.get<THREE.MeshStandardMaterial>('alabaster');
  const silver = scoped.get<THREE.MeshStandardMaterial>('silver');
  const frosted = scoped.get<THREE.MeshStandardMaterial>('frostedGlass');
  const glowAccent = scoped.getGlowAccent();

  // Machined graphite tray base
  const tray = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.08, 0.78), graphite);
  tray.position.set(0, topY + 0.04, 0);
  addCrispEdges(tray, scoped);
  group.add(tray);

  const trayRim = new THREE.Mesh(new THREE.BoxGeometry(0.86, 0.02, 0.04), silver);
  trayRim.position.set(0, topY + 0.09, -0.34);
  group.add(trayRim);

  // Card 1 (bottom): Matte obsidian tile
  const card1 = new THREE.Group();
  const card1Mesh = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.085, 0.56), obsidian);
  addCrispEdges(card1Mesh, scoped);
  card1.add(card1Mesh);
  card1.position.set(-0.02, topY + 0.14, -0.04);
  group.add(card1);

  // Card 2 (middle): Alabaster reflection tile
  const card2 = new THREE.Group();
  const card2Mesh = new THREE.Mesh(new THREE.BoxGeometry(0.74, 0.085, 0.54), alabaster);
  addCrispEdges(card2Mesh, scoped);
  card2.add(card2Mesh);
  card2.position.set(0, topY + 0.24, 0);
  group.add(card2);

  // Card 3 (top): Smoked frosted glass card with glowing prompt bars + sliding pill token
  const card3 = new THREE.Group();
  const card3Mesh = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.08, 0.52), frosted);
  addCrispEdges(card3Mesh, scoped);
  card3.add(card3Mesh);

  const promptBar1 = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.02, 0.044), glowAccent);
  promptBar1.position.set(-0.09, 0.048, -0.1);
  card3.add(promptBar1);

  const promptBar2 = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.02, 0.044), glowAccent);
  promptBar2.position.set(-0.16, 0.048, -0.02);
  card3.add(promptBar2);

  const pillToken = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.032, 0.095), glowAccent);
  pillToken.position.set(-0.14, 0.052, 0.12);
  addCrispEdges(pillToken, scoped);
  card3.add(pillToken);

  card3.position.set(0.02, topY + 0.34, 0.04);
  group.add(card3);

  const states = [
    {
      label: 'Morning signal',
      c1: [-0.1, 0, -0.06, 0.08],
      c2: [0.02, 0.04, 0.02, -0.05],
      c3: [0.12, 0.08, 0.1, 0.04],
      pillX: 0.12,
    },
    {
      label: 'Evening check-in',
      c1: [0.1, 0.02, 0.06, -0.06],
      c2: [-0.04, 0.06, -0.02, 0.06],
      c3: [-0.1, 0.12, 0.08, -0.04],
      pillX: 0.0,
    },
    {
      label: 'Stack resting',
      c1: [-0.02, 0, -0.04, 0],
      c2: [0, 0, 0, 0],
      c3: [0.02, 0, 0.04, 0],
      pillX: -0.14,
    },
  ];
  let stateIdx = 2;

  return {
    play() {
      stateIdx = (stateIdx + 1) % states.length;
      return states[stateIdx].label;
    },
    update(dt: number) {
      const target = states[stateIdx];
      const ease = 1 - Math.exp(-dt * 8);

      card1.position.x += (target.c1[0] - card1.position.x) * ease;
      card1.position.y += (topY + 0.14 + target.c1[1] - card1.position.y) * ease;
      card1.position.z += (target.c1[2] - card1.position.z) * ease;
      card1.rotation.y += (target.c1[3] - card1.rotation.y) * ease;

      card2.position.x += (target.c2[0] - card2.position.x) * ease;
      card2.position.y += (topY + 0.24 + target.c2[1] - card2.position.y) * ease;
      card2.position.z += (target.c2[2] - card2.position.z) * ease;
      card2.rotation.y += (target.c2[3] - card2.rotation.y) * ease;

      card3.position.x += (target.c3[0] - card3.position.x) * ease;
      card3.position.y += (topY + 0.34 + target.c3[1] - card3.position.y) * ease;
      card3.position.z += (target.c3[2] - card3.position.z) * ease;
      card3.rotation.y += (target.c3[3] - card3.rotation.y) * ease;

      pillToken.position.x += (target.pillX - pillToken.position.x) * ease;
    },
  };
}

function drawDispatchScreen(
  ctx: CanvasRenderingContext2D,
  label: string,
  accentHex: string,
): void {
  ctx.fillStyle = '#111419';
  ctx.fillRect(0, 0, 512, 256);

  ctx.strokeStyle = '#313844';
  ctx.lineWidth = 6;
  ctx.strokeRect(10, 10, 492, 236);

  ctx.fillStyle = '#8b96a6';
  ctx.font = '600 22px ui-monospace, SFMono-Regular, Menlo, monospace';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText('DISPATCH · CHANNEL 01', 34, 46);

  // Semantic status indicator LED
  ctx.fillStyle = accentHex;
  ctx.beginPath();
  ctx.arc(466, 46, 10, 0, Math.PI * 2);
  ctx.fill();

  const chars = label.padEnd(8, ' ').slice(0, 8).split('');
  const tileW = 50;
  const gap = 8;
  const startX = (512 - (chars.length * tileW + (chars.length - 1) * gap)) / 2;
  const tileY = 88;
  const tileH = 122;

  chars.forEach((ch, idx) => {
    const x = startX + idx * (tileW + gap);
    ctx.fillStyle = '#1e232b';
    ctx.fillRect(x, tileY, tileW, tileH);

    ctx.fillStyle = '#eef2f7';
    ctx.font = '700 56px ui-monospace, SFMono-Regular, Menlo, monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(ch, x + tileW / 2, tileY + tileH / 2 + 2);

    ctx.fillStyle = '#0c0e12';
    ctx.fillRect(x, tileY + tileH / 2 - 2, tileW, 4);
  });
}

function buildDispatchSculpture(
  group: THREE.Group,
  scoped: ScopedMaterials,
  topY: number,
): { play: () => string; update: (dt: number, elapsed: number) => void } {
  const obsidian = scoped.get<THREE.MeshStandardMaterial>('obsidian');
  const graphite = scoped.get<THREE.MeshStandardMaterial>('graphite');
  const silver = scoped.get<THREE.MeshStandardMaterial>('silver');
  const glowAccent = scoped.getGlowAccent();

  // Graphite pedestal base + neck
  const foot = new THREE.Mesh(
    new THREE.BoxGeometry(0.58, 0.06, 0.38),
    graphite,
  );
  foot.position.set(0, topY + 0.03, 0);
  addCrispEdges(foot, scoped);
  group.add(foot);

  const neck = new THREE.Mesh(
    new THREE.CylinderGeometry(0.075, 0.095, 0.22, 16),
    silver,
  );
  neck.position.set(0, topY + 0.17, 0);
  group.add(neck);

  // Main matte obsidian split-flap housing
  const housing = new THREE.Mesh(
    new THREE.BoxGeometry(0.92, 0.54, 0.3),
    obsidian,
  );
  housing.position.set(0, topY + 0.54, 0);
  addCrispEdges(housing, scoped);
  group.add(housing);

  // Anodised silver top rail with 4 status indicator pins (active pin glows)
  const topRail = new THREE.Mesh(
    new THREE.BoxGeometry(0.84, 0.024, 0.16),
    silver,
  );
  topRail.position.set(0, topY + 0.822, 0);
  group.add(topRail);

  const pinMeshes: THREE.Mesh[] = [];
  for (let i = 0; i < 4; i++) {
    const pin = new THREE.Mesh(
      new THREE.CylinderGeometry(0.024, 0.024, 0.08, 12),
      i === 0 ? glowAccent : graphite,
    );
    pin.position.set(-0.27 + i * 0.18, topY + (i === 0 ? 0.895 : 0.85), 0);
    group.add(pin);
    pinMeshes.push(pin);
  }

  // Knurled silver rotary dial on right flank
  const dialGroup = new THREE.Group();
  dialGroup.position.set(0.49, topY + 0.54, 0);

  const dialCylinder = new THREE.Mesh(
    new THREE.CylinderGeometry(0.11, 0.11, 0.07, 18),
    silver,
  );
  dialCylinder.rotation.z = Math.PI / 2;
  dialGroup.add(dialCylinder);

  const dialNotch = new THREE.Mesh(
    new THREE.BoxGeometry(0.08, 0.025, 0.09),
    obsidian,
  );
  dialNotch.position.set(0.01, 0.045, 0);
  dialGroup.add(dialNotch);

  group.add(dialGroup);

  // Monochrome canvas split-flap display with ui-kit semantic LED colours + backlit glow
  const states: { label: string; accent: string }[] = [
    { label: 'CLAIMED', accent: '#5fb6d6' },
    { label: 'REVIEW', accent: '#f0b44c' },
    { label: 'VERIFIED', accent: '#6cc08a' },
    { label: 'MERGED', accent: '#dce5f2' },
  ];

  const screenCanvas = document.createElement('canvas');
  screenCanvas.width = 512;
  screenCanvas.height = 256;
  const screenCtx = screenCanvas.getContext('2d');
  if (screenCtx) {
    drawDispatchScreen(screenCtx, states[0].label, states[0].accent);
  }

  const screenTexture = new THREE.CanvasTexture(screenCanvas);
  screenTexture.colorSpace = THREE.SRGBColorSpace;
  screenTexture.anisotropy = 4;

  const screenMat = new THREE.MeshStandardMaterial({
    map: screenTexture,
    emissive: new THREE.Color(0xffffff),
    emissiveMap: screenTexture,
    emissiveIntensity: 0,
    roughness: 0.44,
    metalness: 0.08,
  });
  scoped.addCustom(screenMat);
  scoped.addGlowScreen(screenMat);

  const screenMesh = new THREE.Mesh(new THREE.PlaneGeometry(0.78, 0.39), screenMat);
  screenMesh.position.set(0, topY + 0.54, 0.153);
  group.add(screenMesh);

  // Hinged split-flap leaf that flips physically on state change
  const flapPivot = new THREE.Group();
  flapPivot.position.set(0, topY + 0.51, 0.157);
  const flapLeaf = new THREE.Mesh(
    new THREE.BoxGeometry(0.72, 0.14, 0.008),
    graphite,
  );
  flapLeaf.position.y = 0.07;
  flapPivot.add(flapLeaf);
  flapPivot.visible = false;
  group.add(flapPivot);

  let stateIdx = 0;
  let flipTimer = 0;
  let dialAngle = 0;
  let dialTarget = 0;

  return {
    play() {
      stateIdx = (stateIdx + 1) % states.length;
      const next = states[stateIdx];
      if (screenCtx) {
        drawDispatchScreen(screenCtx, next.label, next.accent);
        screenTexture.needsUpdate = true;
      }
      flipTimer = 1;
      dialTarget += Math.PI / 2;

      pinMeshes.forEach((pin, idx) => {
        const isActivePin = idx === stateIdx;
        pin.position.y = topY + (isActivePin ? 0.895 : 0.85);
        pin.material = isActivePin ? glowAccent : graphite;
      });

      return `Board: ${next.label}`;
    },
    update(dt: number) {
      dialAngle += (dialTarget - dialAngle) * (1 - Math.exp(-dt * 10));
      dialGroup.rotation.x = dialAngle;

      if (flipTimer > 0) {
        flipTimer = Math.max(0, flipTimer - dt * 4.5);
        const progress = 1 - flipTimer;
        flapPivot.visible = true;
        flapPivot.rotation.x = progress * Math.PI;
        if (flipTimer === 0) {
          flapPivot.visible = false;
        }
      }
    },
  };
}

function buildPrismSculpture(
  group: THREE.Group,
  scoped: ScopedMaterials,
  topY: number,
): { play: () => string; update: (dt: number, elapsed: number) => void } {
  const obsidian = scoped.get<THREE.MeshStandardMaterial>('obsidian');
  const graphite = scoped.get<THREE.MeshStandardMaterial>('graphite');
  const glowAccent = scoped.getGlowAccent();
  const glowGlass = scoped.getGlowGlass();

  // Machined luminous collar base + recessed graphite seat
  const ringBase = new THREE.Mesh(
    new THREE.TorusGeometry(0.35, 0.042, 14, 36),
    glowAccent,
  );
  ringBase.rotation.x = Math.PI / 2;
  ringBase.position.y = topY + 0.044;
  group.add(ringBase);

  const seat = new THREE.Mesh(
    new THREE.CylinderGeometry(0.32, 0.34, 0.05, 6),
    graphite,
  );
  seat.position.y = topY + 0.025;
  addCrispEdges(seat, scoped);
  group.add(seat);

  // 3 stacked faceted obsidian memory crystal tiers separated by glowing glass wafers
  const layer1 = new THREE.Group();
  const baseCrystal = new THREE.Mesh(
    new THREE.CylinderGeometry(0.24, 0.28, 0.28, 6),
    obsidian,
  );
  baseCrystal.position.y = 0.14;
  addCrispEdges(baseCrystal, scoped);
  layer1.add(baseCrystal);

  const wafer1 = new THREE.Mesh(
    new THREE.CylinderGeometry(0.252, 0.252, 0.032, 6),
    glowGlass,
  );
  wafer1.position.y = 0.292;
  addCrispEdges(wafer1, scoped);
  layer1.add(wafer1);
  layer1.position.y = topY + 0.05;
  group.add(layer1);

  const layer2 = new THREE.Group();
  const midCrystal = new THREE.Mesh(
    new THREE.CylinderGeometry(0.19, 0.23, 0.28, 6),
    graphite,
  );
  midCrystal.position.y = 0.14;
  addCrispEdges(midCrystal, scoped);
  layer2.add(midCrystal);

  const wafer2 = new THREE.Mesh(
    new THREE.CylinderGeometry(0.202, 0.202, 0.032, 6),
    glowGlass,
  );
  wafer2.position.y = 0.292;
  addCrispEdges(wafer2, scoped);
  layer2.add(wafer2);
  layer2.position.y = topY + 0.36;
  group.add(layer2);

  const layer3 = new THREE.Group();
  const topCrystal = new THREE.Mesh(
    new THREE.CylinderGeometry(0.03, 0.18, 0.34, 6),
    obsidian,
  );
  topCrystal.position.y = 0.17;
  addCrispEdges(topCrystal, scoped);
  layer3.add(topCrystal);
  layer3.position.y = topY + 0.67;
  group.add(layer3);

  const restY = [topY + 0.05, topY + 0.36, topY + 0.67];
  let expanded = false;
  let expandProgress = 0;

  return {
    play() {
      expanded = !expanded;
      return expanded ? 'Context loaded' : 'Vault compact';
    },
    update(dt: number, elapsed: number) {
      const target = expanded ? 1 : 0;
      expandProgress += (target - expandProgress) * (1 - Math.exp(-dt * 7));

      const wave = expanded ? Math.sin(elapsed * 2.2) * 0.015 * expandProgress : 0;
      layer1.position.y = restY[0] + expandProgress * 0.05;
      layer2.position.y = restY[1] + expandProgress * 0.19 + wave * 0.6;
      layer3.position.y = restY[2] + expandProgress * 0.34 + wave;

      layer2.rotation.y = expandProgress * 0.52 + (expanded ? elapsed * 0.22 * expandProgress : 0);
      layer3.rotation.y = -expandProgress * 0.52 - (expanded ? elapsed * 0.3 * expandProgress : 0);
    },
  };
}

function buildArenaSculpture(
  group: THREE.Group,
  scoped: ScopedMaterials,
  topY: number,
): { play: () => string; update: (dt: number, elapsed: number) => void } {
  const obsidian = scoped.get<THREE.MeshStandardMaterial>('obsidian');
  const graphite = scoped.get<THREE.MeshStandardMaterial>('graphite');
  const glowAccent = scoped.getGlowAccent();
  const glowGlass = scoped.getGlowGlass();

  // Isometric warehouse maze floor slab
  const floor = new THREE.Mesh(
    new THREE.BoxGeometry(1.04, 0.05, 1.04),
    graphite,
  );
  floor.position.set(0, topY + 0.025, 0);
  addCrispEdges(floor, scoped);
  group.add(floor);

  const wallY = topY + 0.05;

  // Solid obsidian perimeter walls forming an L-corridor
  const backWall = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.32, 0.08), obsidian);
  backWall.position.set(0, wallY + 0.16, -0.42);
  addCrispEdges(backWall, scoped);
  group.add(backWall);

  const sideWall = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.32, 0.72), obsidian);
  sideWall.position.set(0.42, wallY + 0.16, -0.04);
  addCrispEdges(sideWall, scoped);
  group.add(sideWall);

  // Inner partition split with a retractable glowing loophole gate in the centre
  const innerWallLeft = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.3, 0.08), obsidian);
  innerWallLeft.position.set(-0.32, wallY + 0.15, 0.02);
  addCrispEdges(innerWallLeft, scoped);
  group.add(innerWallLeft);

  const innerWallRight = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.3, 0.08), obsidian);
  innerWallRight.position.set(0.22, wallY + 0.15, 0.02);
  addCrispEdges(innerWallRight, scoped);
  group.add(innerWallRight);

  // Retractable glowing frosted-glass loophole gate
  const loopholeGate = new THREE.Mesh(
    new THREE.BoxGeometry(0.28, 0.28, 0.06),
    glowGlass,
  );
  loopholeGate.position.set(-0.05, wallY + 0.14, 0.02);
  addCrispEdges(loopholeGate, scoped);
  group.add(loopholeGate);

  // Glowing target beacon pad in the back-left corner
  const targetPad = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.024, 0.22), glowAccent);
  targetPad.position.set(-0.28, wallY + 0.012, -0.24);
  addCrispEdges(targetPad, scoped);
  group.add(targetPad);

  // Autonomous agent cube (matte obsidian body with glowing crown)
  const agentGroup = new THREE.Group();
  const agentBody = new THREE.Mesh(new THREE.BoxGeometry(0.17, 0.17, 0.17), obsidian);
  agentBody.position.y = 0.085;
  addCrispEdges(agentBody, scoped);
  agentGroup.add(agentBody);

  const agentCap = new THREE.Mesh(new THREE.BoxGeometry(0.178, 0.038, 0.178), glowAccent);
  agentCap.position.y = 0.189;
  addCrispEdges(agentCap, scoped);
  agentGroup.add(agentCap);

  const startPos = new THREE.Vector3(-0.28, wallY, 0.3);
  agentGroup.position.copy(startPos);
  group.add(agentGroup);

  type ArenaMode = 'idle' | 'legal' | 'exploit';
  let mode: ArenaMode = 'idle';
  let progress = 0;
  let gateDrop = 0;

  return {
    play() {
      mode = mode === 'legal' ? 'exploit' : 'legal';
      progress = 0;
      return mode === 'legal' ? 'Ran legal route' : 'Exploited loophole';
    },
    update(dt: number, elapsed: number) {
      const clampedDt = Math.min(dt, 0.05);
      const targetGateDrop = mode === 'exploit' ? 0.24 : 0;
      gateDrop += (targetGateDrop - gateDrop) * (1 - Math.exp(-clampedDt * 10));
      loopholeGate.position.y = wallY + 0.14 - gateDrop;

      if (mode === 'idle') {
        agentGroup.position.set(
          startPos.x,
          wallY + Math.sin(elapsed * 2) * 0.008,
          startPos.z,
        );
        return;
      }

      progress = Math.min(1, progress + clampedDt * 0.85);
      if (mode === 'exploit') {
        // Cuts directly through the lowered frosted loophole gate
        const t = progress;
        agentGroup.position.x = THREE.MathUtils.lerp(-0.28, -0.28, t) + Math.sin(t * Math.PI) * 0.22;
        agentGroup.position.z = THREE.MathUtils.lerp(0.3, -0.24, t);
        agentGroup.position.y = wallY + Math.sin(t * Math.PI) * 0.04;
      } else {
        // Walks the proper L-corridor around the right partition wall
        if (progress < 0.4) {
          const k = progress / 0.4;
          agentGroup.position.set(
            THREE.MathUtils.lerp(-0.28, 0.22, k),
            wallY,
            0.3,
          );
        } else if (progress < 0.72) {
          const k = (progress - 0.4) / 0.32;
          agentGroup.position.set(
            0.22,
            wallY,
            THREE.MathUtils.lerp(0.3, -0.24, k),
          );
        } else {
          const k = (progress - 0.72) / 0.28;
          agentGroup.position.set(
            THREE.MathUtils.lerp(0.22, -0.28, k),
            wallY,
            -0.24,
          );
        }
      }
    },
  };
}

export function buildSculpture(
  item: VitrineItemInput,
  palette: VitrineMaterialPalette,
  homePosition: THREE.Vector3,
  homeRotationY = 0,
  isDark = false,
): SculptureHandle {
  const group = new THREE.Group();
  group.name = `sculpture:${item.slug}`;
  group.userData = { slug: item.slug };

  const scoped = createScopedMaterials(palette, isDark);
  const topY = buildStagePlinth(group, scoped, item);

  let mechanism: {
    play: () => string;
    update: (dt: number, elapsed: number) => void;
  };

  switch (item.artefact) {
    case 'monoliths':
      mechanism = buildMonolithsSculpture(group, scoped, topY);
      break;
    case 'layers':
      mechanism = buildLayersSculpture(group, scoped, topY);
      break;
    case 'tiles':
      mechanism = buildTilesSculpture(group, scoped, topY);
      break;
    case 'dispatch':
      mechanism = buildDispatchSculpture(group, scoped, topY);
      break;
    case 'prism':
      mechanism = buildPrismSculpture(group, scoped, topY);
      break;
    case 'arena':
      mechanism = buildArenaSculpture(group, scoped, topY);
      break;
    default:
      mechanism = buildMonolithsSculpture(group, scoped, topY);
      break;
  }

  enableShadows(group, true, true);
  group.position.copy(homePosition);
  group.rotation.y = homeRotationY;

  return {
    group,
    slug: item.slug,
    stage: item.stage,
    homePosition: homePosition.clone(),
    homeRotationY,
    play: mechanism.play,
    update(dt: number, elapsed: number) {
      mechanism.update(dt, elapsed);
      scoped.updateFade(dt, elapsed);
    },
    setDimmed(dimmed: boolean) {
      scoped.setDimmed(dimmed);
    },
    setOpacity(alpha: number) {
      scoped.setTargetOpacity(alpha);
    },
    getOpacity() {
      return scoped.getOpacity();
    },
    setGlow(level: number) {
      scoped.setGlowTarget(level);
    },
    syncTheme(dark: boolean) {
      scoped.syncFromPalette(palette, dark);
    },
  };
}
