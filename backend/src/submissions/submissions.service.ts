import { Injectable, NotFoundException } from '@nestjs/common'
import type { CreateSubmissionDto } from './dto/create-submission.dto'
import type { RunnerResultDto } from './dto/runner-result.dto'
import type { UpdateSubmissionStatusDto } from './dto/update-submission-status.dto'
import type { SubmissionRecord } from './submissions.types'

@Injectable()
export class SubmissionsService {
  private readonly records: SubmissionRecord[] = []
  private sequence = 1

  create(input: CreateSubmissionDto): SubmissionRecord {
    const now = new Date().toISOString()
    const submission: SubmissionRecord = {
      id: `sub_${String(this.sequence).padStart(4, '0')}`,
      elementSlug: input.elementSlug,
      contributor: input.contributor,
      repositoryUrl: input.repositoryUrl,
      trackingHours: input.trackingHours,
      notes: input.notes,
      status: 'pending',
      createdAt: now,
      updatedAt: now,
    }

    this.sequence += 1
    this.records.unshift(submission)

    return submission
  }

  findAll(): SubmissionRecord[] {
    return this.records
  }

  findOne(id: string): SubmissionRecord {
    const submission = this.records.find((item) => item.id === id)

    if (!submission) {
      throw new NotFoundException(`Submission ${id} not found`)
    }

    return submission
  }

  updateStatus(id: string, input: UpdateSubmissionStatusDto): SubmissionRecord {
    const submission = this.findOne(id)
    submission.status = input.status
    submission.updatedAt = new Date().toISOString()
    return submission
  }

  findValidated(): SubmissionRecord[] {
    return this.records.filter((item) => item.status === 'validated')
  }

  applyRunnerResult(id: string, input: RunnerResultDto): SubmissionRecord {
    const submission = this.findOne(id)
    const now = new Date().toISOString()

    submission.status = input.status
    submission.ciRunUrl = input.ciRunUrl
    submission.runnerSummary = input.summary
    submission.runnerUpdatedAt = now
    submission.updatedAt = now

    return submission
  }

  buildDispatchPayload(id: string) {
    const submission = this.findOne(id)

    return {
      event_type: 'submission_queued',
      client_payload: {
        submission_id: submission.id,
        repository_url: submission.repositoryUrl,
        repository_ref: 'main',
        element_slug: submission.elementSlug,
        contributor: submission.contributor,
      },
    }
  }
}
