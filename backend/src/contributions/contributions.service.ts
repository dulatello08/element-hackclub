import { Injectable } from '@nestjs/common'
import { ElementsService } from '../elements/elements.service'
import { SubmissionsService } from '../submissions/submissions.service'

interface ContributionRecord {
  id: string
  elementSlug: string
  elementTitle: string
  contributor: string
  repositoryUrl: string
  publishedAt: string
  source: 'baseline' | 'submission'
}

const BASELINE_CONTRIBUTIONS: ContributionRecord[] = [
  {
    id: 'ctr-0001',
    elementSlug: 'packet-framing-parser',
    elementTitle: 'Packet Framing Parser',
    contributor: 'Element Example',
    repositoryUrl: 'https://github.com/example/packet-framing-parser',
    publishedAt: '2026-04-01T10:00:00.000Z',
    source: 'baseline',
  },
]

@Injectable()
export class ContributionsService {
  constructor(
    private readonly submissionsService: SubmissionsService,
    private readonly elementsService: ElementsService,
  ) {}

  findAll(): ContributionRecord[] {
    const liveContributions: ContributionRecord[] = this.submissionsService.findValidated().map((submission) => {
      const element = this.elementsService.findBySlug(submission.elementSlug)

      return {
        id: `ctr-${submission.id}`,
        elementSlug: submission.elementSlug,
        elementTitle: element.title,
        contributor: submission.contributor,
        repositoryUrl: submission.repositoryUrl,
        publishedAt: submission.updatedAt,
        source: 'submission',
      }
    })

    return [...liveContributions, ...BASELINE_CONTRIBUTIONS]
  }
}
