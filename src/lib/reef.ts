export type CoralStage = 'polyp' | 'bud' | 'branch' | 'reef';
export type CoralSpecies = 'staghorn' | 'fan' | 'anemone' | 'kelp' | 'brain';
export type SpriteVariant = 'default' | 'alt';
export type ArtefactKind = 'monoliths' | 'arch' | 'compass' | 'dispatch' | 'scales' | 'prism';

export interface StageMeta {
  id: CoralStage;
  label: string;
  coralLabel: string;
  desc: string;
  tagClass: string;
  displayHeight: number;
}

export const STAGES: StageMeta[] = [
  { id: 'polyp', label: 'Idea', coralLabel: 'Polyp', desc: 'Framing & early notes', tagClass: '', displayHeight: 64 },
  { id: 'bud', label: 'Prototype', coralLabel: 'Bud', desc: 'Early working build', tagClass: 'jm-tag--warning', displayHeight: 80 },
  { id: 'branch', label: 'MVP', coralLabel: 'Branch', desc: 'Usable core release', tagClass: 'jm-tag--info', displayHeight: 112 },
  { id: 'reef', label: 'Live', coralLabel: 'Blooming', desc: 'Shipped & maintained', tagClass: 'jm-tag--success', displayHeight: 140 },
];

export const STAGE_MAP: Record<CoralStage, StageMeta> = {
  polyp: STAGES[0],
  bud: STAGES[1],
  branch: STAGES[2],
  reef: STAGES[3],
};

export function getCoralSpritePath(
  stage: CoralStage,
  species: CoralSpecies,
  variant: SpriteVariant = 'default',
  baseUrl = '/'
): string {
  const prefix = baseUrl.endsWith('/') ? baseUrl : `${baseUrl}/`;
  if (stage === 'polyp') {
    return `${prefix}sprites/${variant === 'alt' ? 'stage-polyp-2.png' : 'stage-polyp.png'}`;
  }
  if (stage === 'bud') {
    return `${prefix}sprites/${variant === 'alt' ? 'stage-bud-2.png' : 'stage-bud.png'}`;
  }
  if (stage === 'reef' && species === 'staghorn' && variant === 'alt') {
    return `${prefix}sprites/staghorn-reef-2.png`;
  }
  return `${prefix}sprites/${species}-${stage}.png`;
}

export function getStageMeta(stage: CoralStage): StageMeta {
  return STAGE_MAP[stage];
}
