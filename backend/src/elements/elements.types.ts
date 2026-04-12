export type ElementTrack = 'software' | 'firmware' | 'hardware'
export type ElementDifficulty = 'starter' | 'standard' | 'advanced'

export interface ElementRecord {
  id: string
  slug: string
  title: string
  track: ElementTrack
  difficulty: ElementDifficulty
  summary: string
  shipChecklist: string[]
}
