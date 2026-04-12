import { IsIn } from 'class-validator'
import type { SubmissionStatus } from '../submissions.types'

export class UpdateSubmissionStatusDto {
  @IsIn(['pending', 'validated', 'rejected'])
  status!: SubmissionStatus
}
