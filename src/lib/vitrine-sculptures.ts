import * as THREE from 'three';

export type VitrineStage = 'idea' | 'prototype' | 'mvp' | 'live' | 'note';

export type VitrineArtefact =
  | 'monoliths'
  | 'arch'
  | 'compass'
  | 'dispatch'
  | 'scales'
  | 'prism'
  | 'book';

export interface VitrineItemInput {
  slug: string;
  code?: string;
  title: string;
  kind: 'project' | 'note';
  stage: VitrineStage;
  artefact: VitrineArtefact;
  plaque?: string;
  underside?: string;
  bookColourIndex?: number;
  bookIndex?: number;
}

export interface SculptureHandle {
  group: THREE.Group;
  slug: string;
  kind: 'project' | 'note';
  stage: VitrineStage;
  homePosition: THREE.Vector3;
  homeRotationY: number;
  play: () => string;
  update: (dt: number, elapsed: number) => void;
  setDimmed: (dimmed: boolean) => void;
  syncTheme: (isDark: boolean) => void;
}

export interface DeskLampHandle {
  group: THREE.Group;
  bulbMesh: THREE.Mesh;
  lightLocalPosition: THREE.Vector3;
  pullChain: () => void;
  setLit: (lit: boolean) => void;
  update: (dt: number, elapsed: number) => void;
  syncTheme: (isDark: boolean) => void;
}

export interface VitrineMaterialPalette {
  obsidian: THREE.MeshStandardMaterial;
  obsidianLight: THREE.MeshStandardMaterial;
  brass: THREE.MeshStandardMaterial;
  brassMuted: THREE.MeshStandardMaterial;
  ceramic: THREE.MeshStandardMaterial;
  terracotta: THREE.MeshStandardMaterial;
  slate: THREE.MeshStandardMaterial;
  pageCream: THREE.MeshStandardMaterial;
  bookCloths: THREE.MeshStandardMaterial[];
  blueprintLine: THREE.LineDashedMaterial;
  lampShade: THREE.MeshStandardMaterial;
  lampInner: THREE.MeshStandardMaterial;
  lampBulb: THREE.MeshStandardMaterial;
}

type MaterialKey =
  | 'obsidian'
  | 'obsidianLight'
  | 'brass'
  | 'brassMuted'
  | 'ceramic'
  | 'terracotta'
  | 'slate'
  | 'pageCream'
  | 'bookCloth0'
  | 'bookCloth1'
  | 'bookCloth2'
  | 'blueprintLine';

export function createVitrineMaterials(isDark: boolean): VitrineMaterialPalette {
  const palette: VitrineMaterialPalette = {
    obsidian: new THREE.MeshStandardMaterial({
      color: 0x242830,
      roughness: 0.82,
      metalness: 0.08,
    }),
    obsidianLight: new THREE.MeshStandardMaterial({
      color: 0x373d47,
      roughness: 0.84,
      metalness: 0.06,
    }),
    brass: new THREE.MeshStandardMaterial({
      color: 0xc9a567,
      roughness: 0.34,
      metalness: 0.82,
    }),
    brassMuted: new THREE.MeshStandardMaterial({
      color: 0xb18f58,
      roughness: 0.46,
      metalness: 0.72,
    }),
    ceramic: new THREE.MeshStandardMaterial({
      color: 0xebe5d9,
      roughness: 0.76,
      metalness: 0.02,
    }),
    terracotta: new THREE.MeshStandardMaterial({
      color: 0xc26a4d,
      roughness: 0.78,
      metalness: 0.04,
    }),
    slate: new THREE.MeshStandardMaterial({
      color: 0x2c323b,
      roughness: 0.88,
      metalness: 0.08,
    }),
    pageCream: new THREE.MeshStandardMaterial({
      color: 0xe7e0d2,
      roughness: 0.92,
      metalness: 0.0,
    }),
    bookCloths: [
      new THREE.MeshStandardMaterial({
        color: 0xa95943,
        roughness: 0.9,
        metalness: 0.02,
      }),
      new THREE.MeshStandardMaterial({
        color: 0x2f353e,
        roughness: 0.9,
        metalness: 0.04,
      }),
      new THREE.MeshStandardMaterial({
        color: 0xb88b4b,
        roughness: 0.88,
        metalness: 0.03,
      }),
    ],
    blueprintLine: new THREE.LineDashedMaterial({
      color: 0x677282,
      dashSize: 0.08,
      gapSize: 0.055,
      transparent: true,
      opacity: 0.92,
    }),
    lampShade: new THREE.MeshStandardMaterial({
      color: 0x23272e,
      roughness: 0.68,
      metalness: 0.24,
    }),
    lampInner: new THREE.MeshStandardMaterial({
      color: 0xede2cc,
      roughness: 0.52,
      metalness: 0.08,
      side: THREE.BackSide,
    }),
    lampBulb: new THREE.MeshStandardMaterial({
      color: 0xf7eedb,
      roughness: 0.35,
      metalness: 0.0,
      emissive: new THREE.Color(0xffbd70),
      emissiveIntensity: 0,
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
    palette.obsidian.color.setHex(0x2d323c);
    palette.obsidian.emissive.setHex(0x0b0d12);
    palette.obsidian.emissiveIntensity = 0.22;

    palette.obsidianLight.color.setHex(0x3f4652);
    palette.obsidianLight.emissive.setHex(0x0d1016);
    palette.obsidianLight.emissiveIntensity = 0.18;

    palette.slate.color.setHex(0x313842);
    palette.slate.emissive.setHex(0x0a0d12);
    palette.slate.emissiveIntensity = 0.2;

    palette.brass.color.setHex(0xd4b072);
    palette.brass.emissive.setHex(0x291c09);
    palette.brass.emissiveIntensity = 0.24;

    palette.brassMuted.color.setHex(0xb9965d);
    palette.brassMuted.emissive.setHex(0x1f1508);
    palette.brassMuted.emissiveIntensity = 0.18;

    palette.ceramic.color.setHex(0xe8e0d2);
    palette.ceramic.emissive.setHex(0x14110c);
    palette.ceramic.emissiveIntensity = 0.14;

    palette.terracotta.color.setHex(0xc97053);
    palette.terracotta.emissive.setHex(0x1f0d07);
    palette.terracotta.emissiveIntensity = 0.18;

    palette.blueprintLine.color.setHex(0x8898b0);
    palette.lampShade.color.setHex(0x2b3038);
  } else {
    palette.obsidian.color.setHex(0x23272f);
    palette.obsidian.emissive.setHex(0x000000);
    palette.obsidian.emissiveIntensity = 0;

    palette.obsidianLight.color.setHex(0x363c46);
    palette.obsidianLight.emissive.setHex(0x000000);
    palette.obsidianLight.emissiveIntensity = 0;

    palette.slate.color.setHex(0x2b313a);
    palette.slate.emissive.setHex(0x000000);
    palette.slate.emissiveIntensity = 0;

    palette.brass.color.setHex(0xc8a466);
    palette.brass.emissive.setHex(0x000000);
    palette.brass.emissiveIntensity = 0;

    palette.brassMuted.color.setHex(0xb08d56);
    palette.brassMuted.emissive.setHex(0x000000);
    palette.brassMuted.emissiveIntensity = 0;

    palette.ceramic.color.setHex(0xebe5d9);
    palette.ceramic.emissive.setHex(0x000000);
    palette.ceramic.emissiveIntensity = 0;

    palette.terracotta.color.setHex(0xc26a4d);
    palette.terracotta.emissive.setHex(0x000000);
    palette.terracotta.emissiveIntensity = 0;

    palette.blueprintLine.color.setHex(0x5e6978);
    palette.lampShade.color.setHex(0x23272e);
  }
}

interface ScopedMaterials {
  get: <T extends THREE.Material>(key: MaterialKey) => T;
  addCustom: (material: THREE.Material) => void;
  setDimmed: (dimmed: boolean) => void;
  syncFromPalette: (palette: VitrineMaterialPalette) => void;
  updateFade: (dt: number) => void;
}

function createScopedMaterials(palette: VitrineMaterialPalette): ScopedMaterials {
  const clones = new Map<MaterialKey, THREE.Material>();
  const customMaterials: THREE.Material[] = [];
  let targetOpacity = 1;
  let currentOpacity = 1;

  const lookupSource = (key: MaterialKey): THREE.Material => {
    switch (key) {
      case 'obsidian':
        return palette.obsidian;
      case 'obsidianLight':
        return palette.obsidianLight;
      case 'brass':
        return palette.brass;
      case 'brassMuted':
        return palette.brassMuted;
      case 'ceramic':
        return palette.ceramic;
      case 'terracotta':
        return palette.terracotta;
      case 'slate':
        return palette.slate;
      case 'pageCream':
        return palette.pageCream;
      case 'bookCloth0':
        return palette.bookCloths[0];
      case 'bookCloth1':
        return palette.bookCloths[1];
      case 'bookCloth2':
        return palette.bookCloths[2];
      case 'blueprintLine':
        return palette.blueprintLine;
    }
  };

  const applyOpacity = (alpha: number): void => {
    const isTransparent = alpha < 0.99;
    for (const [key, mat] of clones.entries()) {
      const baseOpacity = key === 'blueprintLine' ? 0.92 : 1;
      mat.opacity = baseOpacity * alpha;
      mat.transparent = key === 'blueprintLine' || isTransparent;
      if ('depthWrite' in mat) {
        mat.depthWrite = !isTransparent;
      }
    }
    for (const mat of customMaterials) {
      mat.opacity = alpha;
      mat.transparent = isTransparent;
      if ('depthWrite' in mat) {
        mat.depthWrite = !isTransparent;
      }
    }
  };

  return {
    get<T extends THREE.Material>(key: MaterialKey): T {
      let cloned = clones.get(key);
      if (!cloned) {
        cloned = lookupSource(key).clone();
        clones.set(key, cloned);
      }
      return cloned as T;
    },
    addCustom(material: THREE.Material) {
      customMaterials.push(material);
    },
    setDimmed(dimmed: boolean) {
      targetOpacity = dimmed ? 0.22 : 1;
    },
    syncFromPalette(sourcePalette: VitrineMaterialPalette) {
      for (const [key, mat] of clones.entries()) {
        const src =
          key === 'obsidian'
            ? sourcePalette.obsidian
            : key === 'obsidianLight'
              ? sourcePalette.obsidianLight
              : key === 'brass'
                ? sourcePalette.brass
                : key === 'brassMuted'
                  ? sourcePalette.brassMuted
                  : key === 'ceramic'
                    ? sourcePalette.ceramic
                    : key === 'terracotta'
                      ? sourcePalette.terracotta
                      : key === 'slate'
                        ? sourcePalette.slate
                        : key === 'pageCream'
                          ? sourcePalette.pageCream
                          : key === 'bookCloth0'
                            ? sourcePalette.bookCloths[0]
                            : key === 'bookCloth1'
                              ? sourcePalette.bookCloths[1]
                              : key === 'bookCloth2'
                                ? sourcePalette.bookCloths[2]
                                : sourcePalette.blueprintLine;

        if (
          mat instanceof THREE.MeshStandardMaterial &&
          src instanceof THREE.MeshStandardMaterial
        ) {
          mat.color.copy(src.color);
          mat.emissive.copy(src.emissive);
          mat.emissiveIntensity = src.emissiveIntensity;
        } else if (
          mat instanceof THREE.LineDashedMaterial &&
          src instanceof THREE.LineDashedMaterial
        ) {
          mat.color.copy(src.color);
        }
      }
    },
    updateFade(dt: number) {
      if (Math.abs(currentOpacity - targetOpacity) < 0.002) {
        if (currentOpacity !== targetOpacity) {
          currentOpacity = targetOpacity;
          applyOpacity(currentOpacity);
        }
        return;
      }
      const step = 1 - Math.exp(-dt * 9);
      currentOpacity += (targetOpacity - currentOpacity) * step;
      applyOpacity(currentOpacity);
    },
  };
}

function enableShadows(obj: THREE.Object3D, cast = true, receive = true): void {
  obj.traverse((child) => {
    if (child instanceof THREE.Mesh) {
      child.castShadow = cast;
      child.receiveShadow = receive;
    }
  });
}

function createUndersideTexture(
  plaqueText: string,
  markText: string,
  stageLabel: string,
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    // Deep matte slate plate background
    ctx.fillStyle = '#20242b';
    ctx.fillRect(0, 0, 512, 512);

    // Subtle brushed grain lines
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.028)';
    ctx.lineWidth = 1;
    for (let y = 8; y < 512; y += 6) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(512, y);
      ctx.stroke();
    }

    // Outer engraved brass double border
    ctx.strokeStyle = '#c9a66b';
    ctx.lineWidth = 4;
    ctx.strokeRect(26, 26, 460, 460);

    ctx.strokeStyle = 'rgba(201, 166, 107, 0.45)';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(42, 42, 428, 428);

    // Corner registration ticks
    const tick = 16;
    ctx.strokeStyle = '#c9a66b';
    ctx.lineWidth = 2.5;
    const corners: [number, number, number, number][] = [
      [56, 56, 1, 1],
      [456, 56, -1, 1],
      [56, 456, 1, -1],
      [456, 456, -1, -1],
    ];
    for (const [cx, cy, dx, dy] of corners) {
      ctx.beginPath();
      ctx.moveTo(cx, cy + dy * tick);
      ctx.lineTo(cx, cy);
      ctx.lineTo(cx + dx * tick, cy);
      ctx.stroke();
    }

    // Studio hallmark diamond at top
    ctx.save();
    ctx.translate(256, 108);
    ctx.strokeStyle = '#c9a66b';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(0, -18);
    ctx.lineTo(18, 0);
    ctx.lineTo(0, 18);
    ctx.lineTo(-18, 0);
    ctx.closePath();
    ctx.stroke();
    ctx.fillStyle = '#c9a66b';
    ctx.beginPath();
    ctx.arc(0, 0, 3.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // Catalogue code
    ctx.fillStyle = '#d7b77e';
    ctx.font = '600 26px ui-monospace, SFMono-Regular, Menlo, monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(plaqueText.toUpperCase(), 256, 174);

    // Thin divider rule
    ctx.strokeStyle = 'rgba(201, 166, 107, 0.5)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(116, 214);
    ctx.lineTo(396, 214);
    ctx.stroke();

    // Main stamped mark (wrap cleanly across up to 2 lines)
    ctx.fillStyle = '#ebe5d8';
    ctx.font = '600 32px ui-monospace, SFMono-Regular, Menlo, monospace';
    const words = markText.toUpperCase().split(/\s+/);
    const lines: string[] = [];
    let current = '';
    for (const word of words) {
      const next = current ? `${current} ${word}` : word;
      if (ctx.measureText(next).width > 360 && current) {
        lines.push(current);
        current = word;
      } else {
        current = next;
      }
    }
    if (current) lines.push(current);

    const visibleLines = lines.slice(0, 2);
    const baseLineY = visibleLines.length === 1 ? 278 : 262;
    visibleLines.forEach((line, idx) => {
      ctx.fillText(line, 256, baseLineY + idx * 42);
    });

    // Stage stamp
    ctx.fillStyle = 'rgba(215, 183, 126, 0.82)';
    ctx.font = '500 20px ui-monospace, SFMono-Regular, Menlo, monospace';
    ctx.fillText(`STAGE · ${stageLabel.toUpperCase()}`, 256, 368);

    // Bottom maker line
    ctx.fillStyle = 'rgba(235, 229, 216, 0.52)';
    ctx.font = '500 18px ui-monospace, SFMono-Regular, Menlo, monospace';
    ctx.fillText('J.M. STUDIO VITRINE', 256, 424);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  texture.needsUpdate = true;
  return texture;
}

function addUndersidePlate(
  parent: THREE.Group,
  scoped: ScopedMaterials,
  item: VitrineItemInput,
  size: number,
  yOffset = -0.002,
): void {
  const plaque = `${(item.code || 'NO. 01').toUpperCase()} · 2026`;
  const mark = item.title;
  const texture = createUndersideTexture(plaque, mark, item.stage);

  const plateMat = new THREE.MeshStandardMaterial({
    map: texture,
    roughness: 0.62,
    metalness: 0.28,
  });
  scoped.addCustom(plateMat);

  const plateMesh = new THREE.Mesh(new THREE.PlaneGeometry(size, size), plateMat);
  // Rotate so the plane normal points directly along -Y
  plateMesh.rotation.x = Math.PI / 2;
  plateMesh.position.y = yOffset;
  plateMesh.castShadow = false;
  plateMesh.receiveShadow = false;
  parent.add(plateMesh);
}

function buildStagePlinth(
  group: THREE.Group,
  scoped: ScopedMaterials,
  item: VitrineItemInput,
): number {
  if (item.stage === 'live') {
    const plinthHeight = 0.16;
    const slateMat = scoped.get<THREE.MeshStandardMaterial>('slate');
    const brassMat = scoped.get<THREE.MeshStandardMaterial>('brass');

    const base = new THREE.Mesh(
      new THREE.BoxGeometry(1.24, plinthHeight, 1.24),
      slateMat,
    );
    base.position.y = plinthHeight / 2;
    group.add(base);

    // Thin brushed brass inlay band around the plinth
    const inlay = new THREE.Mesh(
      new THREE.BoxGeometry(1.256, 0.026, 1.256),
      brassMat,
    );
    inlay.position.y = plinthHeight * 0.52;
    group.add(inlay);

    // Subtle stepped upper lip
    const cap = new THREE.Mesh(
      new THREE.BoxGeometry(1.16, 0.018, 1.16),
      slateMat,
    );
    cap.position.y = plinthHeight + 0.009;
    group.add(cap);

    addUndersidePlate(group, scoped, item, 0.96, -0.002);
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
    group.add(slab);

    addUndersidePlate(group, scoped, item, 0.92, -0.002);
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

  // Subtle recessed underside mounting plate so the engraved mark is visible when flipped
  const padMat = scoped.get<THREE.MeshStandardMaterial>('slate');
  const pad = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.012, 0.9), padMat);
  pad.position.y = 0.006;
  group.add(pad);

  addUndersidePlate(group, scoped, item, 0.86, -0.002);
  return plinthHeight;
}

function buildMonolithsSculpture(
  group: THREE.Group,
  scoped: ScopedMaterials,
  topY: number,
): { play: () => string; update: (dt: number, elapsed: number) => void } {
  const obsidian = scoped.get<THREE.MeshStandardMaterial>('obsidian');
  const obsidianLight = scoped.get<THREE.MeshStandardMaterial>('obsidianLight');
  const brass = scoped.get<THREE.MeshStandardMaterial>('brass');
  const ceramic = scoped.get<THREE.MeshStandardMaterial>('ceramic');

  // Block 1: Tall matte obsidian column (back-left)
  const col = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.88, 0.36), obsidian);
  col.position.set(-0.22, topY + 0.44, -0.16);
  group.add(col);

  // Fine brass architectural seam on tall column
  const colBand = new THREE.Mesh(new THREE.BoxGeometry(0.372, 0.022, 0.372), brass);
  colBand.position.set(-0.22, topY + 0.66, -0.16);
  group.add(colBand);

  // Block 2: Horizontal matte ceramic/obsidian bridge block (front)
  const bridge = new THREE.Mesh(
    new THREE.BoxGeometry(0.74, 0.28, 0.32),
    ceramic,
  );
  bridge.position.set(0.02, topY + 0.14, 0.22);
  group.add(bridge);

  // Block 3: Mid-height stepped stone block (back-right)
  const midBlock = new THREE.Mesh(
    new THREE.BoxGeometry(0.38, 0.52, 0.36),
    obsidianLight,
  );
  midBlock.position.set(0.22, topY + 0.26, -0.16);
  group.add(midBlock);

  // Interlocking brushed brass keystone group (lifts on play)
  const keystoneGroup = new THREE.Group();
  const restY = topY + 0.52;
  keystoneGroup.position.set(0.04, restY, 0.02);

  const keystoneBody = new THREE.Mesh(
    new THREE.BoxGeometry(0.34, 0.34, 0.34),
    brass,
  );
  keystoneBody.position.y = 0.17;
  keystoneGroup.add(keystoneBody);

  // Recessed precision dowel pin visible when keystone lifts
  const dowel = new THREE.Mesh(
    new THREE.CylinderGeometry(0.045, 0.045, 0.22, 16),
    obsidian,
  );
  dowel.position.y = -0.09;
  keystoneGroup.add(dowel);

  group.add(keystoneGroup);

  let lifted = false;
  let liftProgress = 0;

  return {
    play() {
      lifted = !lifted;
      return lifted ? 'Keystone lifted' : 'Keystone locked';
    },
    update(dt: number, elapsed: number) {
      const target = lifted ? 1 : 0;
      liftProgress += (target - liftProgress) * (1 - Math.exp(-dt * 8));
      const hover = lifted ? Math.sin(elapsed * 2.4) * 0.018 * liftProgress : 0;
      keystoneGroup.position.y = restY + liftProgress * 0.34 + hover;
      keystoneGroup.rotation.y = liftProgress * (Math.PI / 4);
    },
  };
}

function buildArchSculpture(
  group: THREE.Group,
  scoped: ScopedMaterials,
  topY: number,
): { play: () => string; update: (dt: number, elapsed: number) => void } {
  const obsidian = scoped.get<THREE.MeshStandardMaterial>('obsidian');
  const obsidianLight = scoped.get<THREE.MeshStandardMaterial>('obsidianLight');
  const brass = scoped.get<THREE.MeshStandardMaterial>('brass');
  const ceramic = scoped.get<THREE.MeshStandardMaterial>('ceramic');

  // Two stepped stone piers
  const pierOffsets = [-0.34, 0.34];
  for (const x of pierOffsets) {
    const footing = new THREE.Mesh(
      new THREE.BoxGeometry(0.24, 0.09, 0.34),
      obsidianLight,
    );
    footing.position.set(x, topY + 0.045, 0);
    group.add(footing);

    const pier = new THREE.Mesh(
      new THREE.BoxGeometry(0.18, 0.72, 0.26),
      obsidian,
    );
    pier.position.set(x, topY + 0.09 + 0.36, 0);
    group.add(pier);
  }

  // Semicircular stone arch ring connecting the piers
  const archRing = new THREE.Mesh(
    new THREE.TorusGeometry(0.34, 0.088, 12, 28, Math.PI),
    obsidian,
  );
  archRing.position.set(0, topY + 0.76, 0);
  group.add(archRing);

  // Cream ceramic threshold step between piers
  const threshold = new THREE.Mesh(
    new THREE.BoxGeometry(0.46, 0.045, 0.24),
    ceramic,
  );
  threshold.position.set(0, topY + 0.0225, 0);
  group.add(threshold);

  // Brushed brass horizontal lintel crowning the arch
  const lintel = new THREE.Mesh(
    new THREE.BoxGeometry(0.96, 0.075, 0.28),
    brass,
  );
  lintel.position.set(0, topY + 1.15, 0);
  group.add(lintel);

  // Suspended brass pendulum anchored beneath the arch crown
  const pendulumPivot = new THREE.Group();
  pendulumPivot.position.set(0, topY + 1.04, 0);

  const rod = new THREE.Mesh(
    new THREE.CylinderGeometry(0.012, 0.012, 0.56, 12),
    brass,
  );
  rod.position.y = -0.28;
  pendulumPivot.add(rod);

  const bob = new THREE.Mesh(new THREE.SphereGeometry(0.088, 20, 16), brass);
  bob.position.y = -0.58;
  pendulumPivot.add(bob);

  const bobCollar = new THREE.Mesh(
    new THREE.CylinderGeometry(0.042, 0.056, 0.05, 16),
    obsidianLight,
  );
  bobCollar.position.y = -0.5;
  pendulumPivot.add(bobCollar);

  group.add(pendulumPivot);

  let angle = 0.08;
  let velocity = 0;
  let swingDir = 1;

  return {
    play() {
      velocity += swingDir * 3.1;
      swingDir *= -1;
      return 'Pendulum swung';
    },
    update(dt: number, elapsed: number) {
      const clampedDt = Math.min(dt, 0.05);
      const stiffness = 14.5;
      const damping = 1.05;
      const accel = -stiffness * angle - damping * velocity;
      velocity += accel * clampedDt;
      angle += velocity * clampedDt;

      // Subtle living micro-sway when near rest
      const ambient = Math.sin(elapsed * 1.1) * 0.012;
      pendulumPivot.rotation.z = angle + ambient;
    },
  };
}

function createCompassDialTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    ctx.fillStyle = '#ebe5d8';
    ctx.fillRect(0, 0, 256, 256);

    const cx = 128;
    const cy = 128;

    // Concentric rings
    ctx.strokeStyle = '#313740';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(cx, cy, 110, 0, Math.PI * 2);
    ctx.stroke();

    ctx.strokeStyle = 'rgba(49, 55, 64, 0.35)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(cx, cy, 86, 0, Math.PI * 2);
    ctx.stroke();

    // Degree tick marks
    for (let i = 0; i < 36; i++) {
      const a = (i / 36) * Math.PI * 2;
      const isMajor = i % 9 === 0;
      const isMid = i % 3 === 0;
      const rInner = isMajor ? 88 : isMid ? 96 : 102;
      ctx.strokeStyle = isMajor ? '#23272f' : 'rgba(49, 55, 64, 0.55)';
      ctx.lineWidth = isMajor ? 3 : 1.5;
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(a) * rInner, cy + Math.sin(a) * rInner);
      ctx.lineTo(cx + Math.cos(a) * 110, cy + Math.sin(a) * 110);
      ctx.stroke();
    }

    // Cardinal letters
    ctx.font = '700 22px ui-monospace, SFMono-Regular, Menlo, monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#c26a4d';
    ctx.fillText('N', cx, 56);
    ctx.fillStyle = '#23272f';
    ctx.fillText('S', cx, 200);
    ctx.fillText('E', 200, cy);
    ctx.fillText('W', 56, cy);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  texture.needsUpdate = true;
  return texture;
}

function buildCompassSculpture(
  group: THREE.Group,
  scoped: ScopedMaterials,
  topY: number,
): { play: () => string; update: (dt: number, elapsed: number) => void } {
  const brass = scoped.get<THREE.MeshStandardMaterial>('brass');
  const brassMuted = scoped.get<THREE.MeshStandardMaterial>('brassMuted');
  const ceramic = scoped.get<THREE.MeshStandardMaterial>('ceramic');
  const obsidian = scoped.get<THREE.MeshStandardMaterial>('obsidian');
  const terracotta = scoped.get<THREE.MeshStandardMaterial>('terracotta');

  // Folded matte cream ceramic open journal on the right/back
  const journalGroup = new THREE.Group();
  journalGroup.position.set(0.18, topY + 0.04, -0.1);
  journalGroup.rotation.y = -0.24;

  const leftPage = new THREE.Mesh(
    new THREE.BoxGeometry(0.38, 0.045, 0.56),
    ceramic,
  );
  leftPage.position.set(-0.18, 0.04, 0);
  leftPage.rotation.z = -0.14;
  journalGroup.add(leftPage);

  const rightPage = new THREE.Mesh(
    new THREE.BoxGeometry(0.38, 0.045, 0.56),
    ceramic,
  );
  rightPage.position.set(0.18, 0.04, 0);
  rightPage.rotation.z = 0.14;
  journalGroup.add(rightPage);

  const spine = new THREE.Mesh(
    new THREE.CylinderGeometry(0.03, 0.03, 0.58, 12),
    terracotta,
  );
  spine.rotation.x = Math.PI / 2;
  spine.position.set(0, 0.015, 0);
  journalGroup.add(spine);

  // Subtle terracotta bookmark ribbon
  const ribbon = new THREE.Mesh(
    new THREE.BoxGeometry(0.035, 0.012, 0.64),
    terracotta,
  );
  ribbon.position.set(0.01, 0.055, 0.04);
  journalGroup.add(ribbon);

  group.add(journalGroup);

  // Brushed brass pocket compass seated on a low brass cradle (front-left)
  const compassAssembly = new THREE.Group();
  compassAssembly.position.set(-0.18, topY + 0.19, 0.16);
  compassAssembly.rotation.x = 0.34;
  compassAssembly.rotation.y = 0.18;

  const caseBody = new THREE.Mesh(
    new THREE.CylinderGeometry(0.28, 0.29, 0.09, 32),
    brass,
  );
  compassAssembly.add(caseBody);

  const bezelRim = new THREE.Mesh(
    new THREE.TorusGeometry(0.275, 0.028, 12, 32),
    brassMuted,
  );
  bezelRim.rotation.x = Math.PI / 2;
  bezelRim.position.y = 0.048;
  compassAssembly.add(bezelRim);

  // Compass bail ring at 12 o'clock
  const bail = new THREE.Mesh(
    new THREE.TorusGeometry(0.065, 0.014, 10, 20),
    brass,
  );
  bail.position.set(0, 0.01, -0.33);
  compassAssembly.add(bail);

  // Dial face with crisp compass rose canvas texture
  const dialTexture = createCompassDialTexture();
  const dialMat = new THREE.MeshStandardMaterial({
    map: dialTexture,
    roughness: 0.72,
    metalness: 0.04,
  });
  scoped.addCustom(dialMat);

  const dialFace = new THREE.Mesh(new THREE.CircleGeometry(0.25, 32), dialMat);
  dialFace.rotation.x = -Math.PI / 2;
  dialFace.position.y = 0.048;
  compassAssembly.add(dialFace);

  // Two-tone diamond compass needle
  const needlePivot = new THREE.Group();
  needlePivot.position.y = 0.066;

  const northHalf = new THREE.Mesh(
    new THREE.ConeGeometry(0.036, 0.19, 4),
    terracotta,
  );
  northHalf.rotation.x = -Math.PI / 2;
  northHalf.position.z = -0.095;
  needlePivot.add(northHalf);

  const southHalf = new THREE.Mesh(
    new THREE.ConeGeometry(0.036, 0.19, 4),
    obsidian,
  );
  southHalf.rotation.x = Math.PI / 2;
  southHalf.position.z = 0.095;
  needlePivot.add(southHalf);

  const capPin = new THREE.Mesh(
    new THREE.CylinderGeometry(0.024, 0.024, 0.025, 16),
    brass,
  );
  needlePivot.add(capPin);

  compassAssembly.add(needlePivot);
  group.add(compassAssembly);

  // Support wedge under compass
  const cradle = new THREE.Mesh(
    new THREE.CylinderGeometry(0.14, 0.2, 0.12, 20),
    obsidian,
  );
  cradle.position.set(-0.18, topY + 0.06, 0.14);
  group.add(cradle);

  const headings: { label: string; angle: number }[] = [
    { label: 'NE', angle: -Math.PI * 0.25 },
    { label: 'SE', angle: -Math.PI * 0.75 },
    { label: 'SW', angle: -Math.PI * 1.25 },
    { label: 'NW', angle: -Math.PI * 1.75 },
  ];
  let headingIdx = 0;
  let currentAngle = headings[0].angle;
  let angularVelocity = 0;

  return {
    play() {
      headingIdx = (headingIdx + 1) % headings.length;
      angularVelocity -= 4.2;
      return `Heading ${headings[headingIdx].label}`;
    },
    update(dt: number) {
      const clampedDt = Math.min(dt, 0.05);
      const targetAngle = headings[headingIdx].angle;
      let diff = targetAngle - currentAngle;
      while (diff > Math.PI) diff -= Math.PI * 2;
      while (diff < -Math.PI) diff += Math.PI * 2;

      const accel = diff * 22 - angularVelocity * 5.2;
      angularVelocity += accel * clampedDt;
      currentAngle += angularVelocity * clampedDt;
      needlePivot.rotation.y = currentAngle;
    },
  };
}

function drawDispatchScreen(
  ctx: CanvasRenderingContext2D,
  label: string,
  accentHex: string,
): void {
  ctx.fillStyle = '#181c22';
  ctx.fillRect(0, 0, 512, 256);

  // Subtle recessed panel border
  ctx.strokeStyle = '#3a414d';
  ctx.lineWidth = 6;
  ctx.strokeRect(10, 10, 492, 236);

  // Header strip
  ctx.fillStyle = '#8b96a6';
  ctx.font = '600 22px ui-monospace, SFMono-Regular, Menlo, monospace';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText('DISPATCH · CHANNEL 01', 34, 46);

  // Status indicator LED
  ctx.fillStyle = accentHex;
  ctx.beginPath();
  ctx.arc(466, 46, 10, 0, Math.PI * 2);
  ctx.fill();

  // Split-flap tile wells
  const chars = label.padEnd(8, ' ').slice(0, 8).split('');
  const tileW = 50;
  const gap = 8;
  const startX = (512 - (chars.length * tileW + (chars.length - 1) * gap)) / 2;
  const tileY = 88;
  const tileH = 122;

  chars.forEach((ch, idx) => {
    const x = startX + idx * (tileW + gap);
    ctx.fillStyle = '#252a33';
    ctx.fillRect(x, tileY, tileW, tileH);

    // Character glyph
    ctx.fillStyle = '#f0e9dc';
    ctx.font = '700 56px ui-monospace, SFMono-Regular, Menlo, monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(ch, x + tileW / 2, tileY + tileH / 2 + 2);

    // Split-flap horizontal seam across middle
    ctx.fillStyle = '#12151a';
    ctx.fillRect(x, tileY + tileH / 2 - 2, tileW, 4);
  });
}

function buildDispatchSculpture(
  group: THREE.Group,
  scoped: ScopedMaterials,
  topY: number,
): { play: () => string; update: (dt: number, elapsed: number) => void } {
  const obsidian = scoped.get<THREE.MeshStandardMaterial>('obsidian');
  const obsidianLight = scoped.get<THREE.MeshStandardMaterial>('obsidianLight');
  const brass = scoped.get<THREE.MeshStandardMaterial>('brass');
  const terracotta = scoped.get<THREE.MeshStandardMaterial>('terracotta');

  // Slim pedestal neck + base flange
  const foot = new THREE.Mesh(
    new THREE.BoxGeometry(0.56, 0.06, 0.36),
    obsidianLight,
  );
  foot.position.set(0, topY + 0.03, 0);
  group.add(foot);

  const neck = new THREE.Mesh(
    new THREE.CylinderGeometry(0.08, 0.1, 0.22, 16),
    brass,
  );
  neck.position.set(0, topY + 0.17, 0);
  group.add(neck);

  // Main matte charcoal split-flap housing
  const housing = new THREE.Mesh(
    new THREE.BoxGeometry(0.92, 0.54, 0.3),
    obsidian,
  );
  housing.position.set(0, topY + 0.54, 0);
  group.add(housing);

  // Brass top trim rail with 4 indicator pins
  const topRail = new THREE.Mesh(
    new THREE.BoxGeometry(0.84, 0.025, 0.16),
    brass,
  );
  topRail.position.set(0, topY + 0.822, 0);
  group.add(topRail);

  const pinMeshes: THREE.Mesh[] = [];
  for (let i = 0; i < 4; i++) {
    const pin = new THREE.Mesh(
      new THREE.CylinderGeometry(0.022, 0.022, 0.07, 12),
      i === 0 ? terracotta : brass,
    );
    pin.position.set(-0.27 + i * 0.18, topY + 0.86, 0);
    group.add(pin);
    pinMeshes.push(pin);
  }

  // Knurled brass rotary dial on right flank
  const dialGroup = new THREE.Group();
  dialGroup.position.set(0.49, topY + 0.54, 0);

  const dialCylinder = new THREE.Mesh(
    new THREE.CylinderGeometry(0.11, 0.11, 0.07, 18),
    brass,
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

  // Canvas-textured split-flap screen
  const states: { label: string; accent: string }[] = [
    { label: 'CLAIMED', accent: '#d9a45b' },
    { label: 'REVIEW', accent: '#6fa4d8' },
    { label: 'VERIFIED', accent: '#75b887' },
    { label: 'MERGED', accent: '#c97254' },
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
    roughness: 0.48,
    metalness: 0.08,
  });
  scoped.addCustom(screenMat);

  const screenMesh = new THREE.Mesh(new THREE.PlaneGeometry(0.78, 0.39), screenMat);
  screenMesh.position.set(0, topY + 0.54, 0.153);
  group.add(screenMesh);

  // Hinged split-flap leaf that physically flips down on state change
  const flapPivot = new THREE.Group();
  flapPivot.position.set(0, topY + 0.51, 0.157);
  const flapLeaf = new THREE.Mesh(
    new THREE.BoxGeometry(0.72, 0.14, 0.008),
    obsidianLight,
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

      // Raise the active indicator pin subtly
      pinMeshes.forEach((pin, idx) => {
        pin.position.y = topY + (idx === stateIdx ? 0.89 : 0.85);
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
  const obsidianLight = scoped.get<THREE.MeshStandardMaterial>('obsidianLight');
  const brass = scoped.get<THREE.MeshStandardMaterial>('brass');

  // Brushed brass ring base + recessed stone seat
  const ringBase = new THREE.Mesh(
    new THREE.TorusGeometry(0.35, 0.042, 14, 36),
    brass,
  );
  ringBase.rotation.x = Math.PI / 2;
  ringBase.position.y = topY + 0.045;
  group.add(ringBase);

  const seat = new THREE.Mesh(
    new THREE.CylinderGeometry(0.32, 0.34, 0.05, 6),
    obsidianLight,
  );
  seat.position.y = topY + 0.025;
  group.add(seat);

  // 3 stacked faceted obsidian memory crystal layers
  const layer1 = new THREE.Group();
  const baseCrystal = new THREE.Mesh(
    new THREE.CylinderGeometry(0.24, 0.28, 0.28, 6),
    obsidian,
  );
  baseCrystal.position.y = 0.14;
  layer1.add(baseCrystal);
  const fillet1 = new THREE.Mesh(
    new THREE.CylinderGeometry(0.246, 0.246, 0.02, 6),
    brass,
  );
  fillet1.position.y = 0.285;
  layer1.add(fillet1);
  layer1.position.y = topY + 0.05;
  group.add(layer1);

  const layer2 = new THREE.Group();
  const midCrystal = new THREE.Mesh(
    new THREE.CylinderGeometry(0.19, 0.23, 0.28, 6),
    obsidianLight,
  );
  midCrystal.position.y = 0.14;
  layer2.add(midCrystal);
  const fillet2 = new THREE.Mesh(
    new THREE.CylinderGeometry(0.196, 0.196, 0.02, 6),
    brass,
  );
  fillet2.position.y = 0.285;
  layer2.add(fillet2);
  layer2.position.y = topY + 0.35;
  group.add(layer2);

  const layer3 = new THREE.Group();
  const topCrystal = new THREE.Mesh(
    new THREE.CylinderGeometry(0.035, 0.18, 0.34, 6),
    obsidian,
  );
  topCrystal.position.y = 0.17;
  layer3.add(topCrystal);
  layer3.position.y = topY + 0.65;
  group.add(layer3);

  const restY = [topY + 0.05, topY + 0.35, topY + 0.65];
  let expanded = false;
  let expandProgress = 0;

  return {
    play() {
      expanded = !expanded;
      return expanded ? 'Context loaded' : 'Vault resting';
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

function buildScalesSculpture(
  group: THREE.Group,
  scoped: ScopedMaterials,
  topY: number,
): { play: () => string; update: (dt: number, elapsed: number) => void } {
  const brass = scoped.get<THREE.MeshStandardMaterial>('brass');
  const brassMuted = scoped.get<THREE.MeshStandardMaterial>('brassMuted');
  const obsidian = scoped.get<THREE.MeshStandardMaterial>('obsidian');
  const terracotta = scoped.get<THREE.MeshStandardMaterial>('terracotta');

  // Turned brass column + stepped pedestal foot
  const foot = new THREE.Mesh(
    new THREE.CylinderGeometry(0.18, 0.24, 0.08, 24),
    brassMuted,
  );
  foot.position.y = topY + 0.04;
  group.add(foot);

  const column = new THREE.Mesh(
    new THREE.CylinderGeometry(0.042, 0.058, 0.84, 20),
    brass,
  );
  column.position.y = topY + 0.48;
  group.add(column);

  const finial = new THREE.Mesh(new THREE.SphereGeometry(0.062, 16, 14), brass);
  finial.position.y = topY + 0.94;
  group.add(finial);

  // Pivoting balance beam
  const beamPivot = new THREE.Group();
  beamPivot.position.set(0, topY + 0.88, 0);

  const beamBar = new THREE.Mesh(
    new THREE.BoxGeometry(0.92, 0.038, 0.055),
    brass,
  );
  beamPivot.add(beamBar);

  // Left pan (Skill: matte obsidian cube)
  const leftPanGroup = new THREE.Group();
  leftPanGroup.position.set(-0.42, 0, 0);

  const leftStem = new THREE.Mesh(
    new THREE.CylinderGeometry(0.01, 0.01, 0.28, 10),
    brassMuted,
  );
  leftStem.position.y = -0.14;
  leftPanGroup.add(leftStem);

  const leftDish = new THREE.Mesh(
    new THREE.CylinderGeometry(0.16, 0.12, 0.028, 20),
    brass,
  );
  leftDish.position.y = -0.29;
  leftPanGroup.add(leftDish);

  const skillCube = new THREE.Mesh(
    new THREE.BoxGeometry(0.19, 0.19, 0.19),
    obsidian,
  );
  skillCube.position.y = -0.18;
  skillCube.rotation.y = Math.PI / 6;
  leftPanGroup.add(skillCube);

  beamPivot.add(leftPanGroup);

  // Right pan (Honesty: warm terracotta sphere)
  const rightPanGroup = new THREE.Group();
  rightPanGroup.position.set(0.42, 0, 0);

  const rightStem = new THREE.Mesh(
    new THREE.CylinderGeometry(0.01, 0.01, 0.28, 10),
    brassMuted,
  );
  rightStem.position.y = -0.14;
  rightPanGroup.add(rightStem);

  const rightDish = new THREE.Mesh(
    new THREE.CylinderGeometry(0.16, 0.12, 0.028, 20),
    brass,
  );
  rightDish.position.y = -0.29;
  rightPanGroup.add(rightDish);

  const honestySphere = new THREE.Mesh(
    new THREE.SphereGeometry(0.115, 20, 16),
    terracotta,
  );
  honestySphere.position.y = -0.165;
  rightPanGroup.add(honestySphere);

  beamPivot.add(rightPanGroup);
  group.add(beamPivot);

  const modes: { label: string; angle: number }[] = [
    { label: 'Tipped: Skill', angle: 0.24 },
    { label: 'Tipped: Honesty', angle: -0.24 },
    { label: 'Balanced', angle: 0 },
  ];
  let modeIdx = 2;
  let currentAngle = 0.09;
  let angularVelocity = 0;

  return {
    play() {
      modeIdx = (modeIdx + 1) % modes.length;
      return modes[modeIdx].label;
    },
    update(dt: number, elapsed: number) {
      const clampedDt = Math.min(dt, 0.05);
      const target = modes[modeIdx].angle + Math.sin(elapsed * 1.4) * 0.012;
      const accel = (target - currentAngle) * 20 - angularVelocity * 4.6;
      angularVelocity += accel * clampedDt;
      currentAngle += angularVelocity * clampedDt;

      beamPivot.rotation.z = currentAngle;
      // Keep hanging pans level under gravity
      leftPanGroup.rotation.z = -currentAngle;
      rightPanGroup.rotation.z = -currentAngle;
    },
  };
}

function buildBookSculpture(
  group: THREE.Group,
  scoped: ScopedMaterials,
  item: VitrineItemInput,
): { play: () => string; update: (dt: number, elapsed: number) => void } {
  const colourIdx = (item.bookColourIndex ?? 0) % 3;
  const clothKey: MaterialKey =
    colourIdx === 0 ? 'bookCloth0' : colourIdx === 1 ? 'bookCloth1' : 'bookCloth2';
  const cloth = scoped.get<THREE.MeshStandardMaterial>(clothKey);
  const pages = scoped.get<THREE.MeshStandardMaterial>('pageCream');
  const brass = scoped.get<THREE.MeshStandardMaterial>('brass');

  const bookHeight = 0.94;
  const bookDepth = 0.64;
  const bookThickness = 0.2;
  const coverThickness = 0.026;

  // Inner cream page block
  const pageBlock = new THREE.Mesh(
    new THREE.BoxGeometry(
      bookThickness - coverThickness * 2,
      bookHeight - 0.05,
      bookDepth - 0.04,
    ),
    pages,
  );
  pageBlock.position.set(0, bookHeight / 2, 0.01);
  group.add(pageBlock);

  // Back cover board
  const backCover = new THREE.Mesh(
    new THREE.BoxGeometry(coverThickness, bookHeight, bookDepth),
    cloth,
  );
  backCover.position.set(
    -bookThickness / 2 + coverThickness / 2,
    bookHeight / 2,
    0,
  );
  group.add(backCover);

  // Spine facing +Z (front of shelf)
  const spineMesh = new THREE.Mesh(
    new THREE.BoxGeometry(bookThickness, bookHeight, 0.035),
    cloth,
  );
  spineMesh.position.set(0, bookHeight / 2, bookDepth / 2 - 0.015);
  group.add(spineMesh);

  // Spine ribs + brass foil stripes
  const ribYs = [bookHeight * 0.2, bookHeight * 0.5, bookHeight * 0.8];
  for (const ry of ribYs) {
    const rib = new THREE.Mesh(
      new THREE.BoxGeometry(bookThickness + 0.012, 0.022, 0.022),
      cloth,
    );
    rib.position.set(0, ry, bookDepth / 2 + 0.004);
    group.add(rib);
  }

  const topFoil = new THREE.Mesh(
    new THREE.BoxGeometry(bookThickness + 0.008, 0.02, 0.012),
    brass,
  );
  topFoil.position.set(0, bookHeight * 0.72, bookDepth / 2 + 0.004);
  group.add(topFoil);

  const bottomFoil = new THREE.Mesh(
    new THREE.BoxGeometry(bookThickness + 0.008, 0.014, 0.012),
    brass,
  );
  bottomFoil.position.set(0, bookHeight * 0.28, bookDepth / 2 + 0.004);
  group.add(bottomFoil);

  // Hinged front cover group (pivots along the spine edge)
  const coverHinge = new THREE.Group();
  coverHinge.position.set(
    bookThickness / 2 - coverThickness / 2,
    bookHeight / 2,
    bookDepth / 2 - 0.015,
  );

  const frontCover = new THREE.Mesh(
    new THREE.BoxGeometry(coverThickness, bookHeight, bookDepth),
    cloth,
  );
  frontCover.position.set(0, 0, -bookDepth / 2 + 0.015);
  coverHinge.add(frontCover);

  group.add(coverHinge);

  // Subtle underside maker stamp on the bottom edge of the notebook
  addUndersidePlate(group, scoped, item, 0.17, -0.002);

  let opened = false;
  let openProgress = 0;

  return {
    play() {
      opened = !opened;
      return opened ? 'Opened notebook' : 'Closed notebook';
    },
    update(dt: number) {
      const target = opened ? 1 : 0;
      openProgress += (target - openProgress) * (1 - Math.exp(-dt * 8));
      coverHinge.rotation.y = openProgress * 0.58;
    },
  };
}

export function buildSculpture(
  item: VitrineItemInput,
  palette: VitrineMaterialPalette,
  homePosition: THREE.Vector3,
  homeRotationY = 0,
): SculptureHandle {
  const group = new THREE.Group();
  group.name = `sculpture:${item.slug}`;
  group.userData = { slug: item.slug, kind: item.kind };

  const scoped = createScopedMaterials(palette);

  let mechanism: {
    play: () => string;
    update: (dt: number, elapsed: number) => void;
  };

  if (item.artefact === 'book' || item.kind === 'note') {
    mechanism = buildBookSculpture(group, scoped, item);
  } else {
    const topY = buildStagePlinth(group, scoped, item);
    switch (item.artefact) {
      case 'monoliths':
        mechanism = buildMonolithsSculpture(group, scoped, topY);
        break;
      case 'arch':
        mechanism = buildArchSculpture(group, scoped, topY);
        break;
      case 'compass':
        mechanism = buildCompassSculpture(group, scoped, topY);
        break;
      case 'dispatch':
        mechanism = buildDispatchSculpture(group, scoped, topY);
        break;
      case 'prism':
        mechanism = buildPrismSculpture(group, scoped, topY);
        break;
      case 'scales':
        mechanism = buildScalesSculpture(group, scoped, topY);
        break;
      default:
        mechanism = buildMonolithsSculpture(group, scoped, topY);
        break;
    }
  }

  enableShadows(group, true, true);
  group.position.copy(homePosition);
  group.rotation.y = homeRotationY;

  return {
    group,
    slug: item.slug,
    kind: item.kind,
    stage: item.stage,
    homePosition: homePosition.clone(),
    homeRotationY,
    play: mechanism.play,
    update(dt: number, elapsed: number) {
      mechanism.update(dt, elapsed);
      scoped.updateFade(dt);
    },
    setDimmed(dimmed: boolean) {
      scoped.setDimmed(dimmed);
    },
    syncTheme(_isDark: boolean) {
      scoped.syncFromPalette(palette);
    },
  };
}

export function buildDeskLamp(
  palette: VitrineMaterialPalette,
  isDark: boolean,
): DeskLampHandle {
  const group = new THREE.Group();
  group.name = 'desk-lamp';
  group.userData = { isDeskLamp: true };

  // Weighted circular base + brass trim ring
  const base = new THREE.Mesh(
    new THREE.CylinderGeometry(0.32, 0.36, 0.08, 28),
    palette.lampShade,
  );
  base.position.y = 0.04;
  group.add(base);

  const baseRing = new THREE.Mesh(
    new THREE.TorusGeometry(0.33, 0.015, 10, 28),
    palette.brass,
  );
  baseRing.rotation.x = Math.PI / 2;
  baseRing.position.y = 0.082;
  group.add(baseRing);

  // Lower angled brass stem
  const lowerStem = new THREE.Mesh(
    new THREE.CylinderGeometry(0.024, 0.028, 0.92, 14),
    palette.brass,
  );
  lowerStem.position.set(-0.08, 0.5, 0);
  lowerStem.rotation.z = 0.2;
  group.add(lowerStem);

  // Elbow joint
  const elbow = new THREE.Mesh(
    new THREE.SphereGeometry(0.048, 16, 14),
    palette.brassMuted,
  );
  elbow.position.set(-0.17, 0.94, 0);
  group.add(elbow);

  // Upper arm reaching inward toward the sculptures
  const upperArm = new THREE.Mesh(
    new THREE.CylinderGeometry(0.02, 0.024, 0.72, 14),
    palette.brass,
  );
  upperArm.position.set(0.08, 1.18, 0);
  upperArm.rotation.z = -0.82;
  group.add(upperArm);

  // Angled mid-century shade head
  const shadeGroup = new THREE.Group();
  shadeGroup.position.set(0.38, 1.34, 0);
  shadeGroup.rotation.z = 0.56;

  const socketCap = new THREE.Mesh(
    new THREE.CylinderGeometry(0.07, 0.085, 0.14, 18),
    palette.brass,
  );
  socketCap.position.y = 0.12;
  shadeGroup.add(socketCap);

  const shadeOuter = new THREE.Mesh(
    new THREE.CylinderGeometry(0.09, 0.31, 0.34, 28, 1, true),
    palette.lampShade,
  );
  shadeOuter.position.y = -0.06;
  shadeGroup.add(shadeOuter);

  const shadeInner = new THREE.Mesh(
    new THREE.CylinderGeometry(0.086, 0.304, 0.335, 28, 1, true),
    palette.lampInner,
  );
  shadeInner.position.y = -0.06;
  shadeGroup.add(shadeInner);

  const shadeRim = new THREE.Mesh(
    new THREE.TorusGeometry(0.308, 0.012, 10, 28),
    palette.brass,
  );
  shadeRim.rotation.x = Math.PI / 2;
  shadeRim.position.y = -0.23;
  shadeGroup.add(shadeRim);

  const bulbMesh = new THREE.Mesh(
    new THREE.SphereGeometry(0.09, 18, 16),
    palette.lampBulb,
  );
  bulbMesh.position.y = -0.1;
  shadeGroup.add(bulbMesh);

  group.add(shadeGroup);

  // Hanging brass pull chain dangling straight down
  const chainGroup = new THREE.Group();
  const chainRestY = 1.16;
  chainGroup.position.set(0.24, chainRestY, 0.04);

  const chainCord = new THREE.Mesh(
    new THREE.CylinderGeometry(0.006, 0.006, 0.34, 8),
    palette.brass,
  );
  chainCord.position.y = -0.17;
  chainGroup.add(chainCord);

  const chainBead = new THREE.Mesh(
    new THREE.SphereGeometry(0.028, 14, 12),
    palette.brass,
  );
  chainBead.position.y = -0.35;
  chainGroup.add(chainBead);

  group.add(chainGroup);

  enableShadows(group, true, true);
  bulbMesh.castShadow = false;

  let pullOffset = 0;
  let pullVelocity = 0;

  const setLit = (lit: boolean): void => {
    palette.lampBulb.emissiveIntensity = lit ? 2.4 : 0.0;
    palette.lampInner.emissive.setHex(lit ? 0x5c3e18 : 0x000000);
    palette.lampInner.emissiveIntensity = lit ? 0.55 : 0;
  };

  setLit(isDark);

  return {
    group,
    bulbMesh,
    lightLocalPosition: new THREE.Vector3(0.46, 1.16, 0.08),
    pullChain() {
      pullVelocity = -1.75;
    },
    setLit,
    update(dt: number) {
      const clampedDt = Math.min(dt, 0.05);
      const accel = -75 * pullOffset - 11 * pullVelocity;
      pullVelocity += accel * clampedDt;
      pullOffset += pullVelocity * clampedDt;
      chainGroup.position.y = chainRestY + Math.min(0.02, Math.max(-0.18, pullOffset));
    },
    syncTheme(dark: boolean) {
      setLit(dark);
    },
  };
}
