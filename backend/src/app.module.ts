import { Module } from '@nestjs/common'
import { ContributionsController } from './contributions/contributions.controller'
import { ContributionsService } from './contributions/contributions.service'
import { ElementsController } from './elements/elements.controller'
import { ElementsService } from './elements/elements.service'
import { HealthController } from './health/health.controller'
import { SubmissionsController } from './submissions/submissions.controller'
import { SubmissionsService } from './submissions/submissions.service'

@Module({
  imports: [],
  controllers: [HealthController, ElementsController, SubmissionsController, ContributionsController],
  providers: [ElementsService, SubmissionsService, ContributionsService],
})
export class AppModule {}
