export type SubmissionStatus = 'pending' | 'validated' | 'rejected'

export interface SubmissionRecord {
  id: string
  elementSlug: string
  contributor: string
  repositoryUrl: string
  trackingHours: number
  notes?: string
  status: SubmissionStatus
  ciRunUrl?: string
  runnerSummary?: string
  runnerUpdatedAt?: string
  createdAt: string
  updatedAt: string
}
