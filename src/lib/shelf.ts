export type ProjectStage = 'idea' | 'prototype' | 'mvp' | 'live';
export type ArtefactKind = 'monoliths' | 'layers' | 'tiles' | 'dispatch' | 'prism' | 'arena';

export interface StageMeta {
  id: ProjectStage;
  label: string;
  desc: string;
  tagClass: string;
  statusClass: string;
}

export const STAGES: StageMeta[] = [
  { id: 'idea', label: 'Idea', desc: 'Framing & early notes', tagClass: '', statusClass: '' },
  { id: 'prototype', label: 'Prototype', desc: 'Early working build', tagClass: 'jm-tag--warning', statusClass: 'jm-status--warning' },
  { id: 'mvp', label: 'MVP', desc: 'Usable core release', tagClass: 'jm-tag--info', statusClass: 'jm-status--info' },
  { id: 'live', label: 'Live', desc: 'Shipped & maintained', tagClass: 'jm-tag--success', statusClass: 'jm-status--success' },
];

export const STAGE_MAP: Record<ProjectStage, StageMeta> = {
  idea: STAGES[0],
  prototype: STAGES[1],
  mvp: STAGES[2],
  live: STAGES[3],
};

export function getStageMeta(stage: ProjectStage): StageMeta {
  return STAGE_MAP[stage];
}
