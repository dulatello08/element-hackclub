import { Body, Controller, Get, Headers, Param, Patch, Post, UnauthorizedException } from '@nestjs/common'
import { CreateSubmissionDto } from './dto/create-submission.dto'
import { RunnerResultDto } from './dto/runner-result.dto'
import { UpdateSubmissionStatusDto } from './dto/update-submission-status.dto'
import { SubmissionsService } from './submissions.service'

@Controller('api/submissions')
export class SubmissionsController {
  constructor(private readonly submissionsService: SubmissionsService) {}

  @Get()
  findAll() {
    return this.submissionsService.findAll()
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.submissionsService.findOne(id)
  }

  @Post()
  create(@Body() input: CreateSubmissionDto) {
    return this.submissionsService.create(input)
  }

  @Patch(':id/status')
  updateStatus(@Param('id') id: string, @Body() input: UpdateSubmissionStatusDto) {
    return this.submissionsService.updateStatus(id, input)
  }

  @Get(':id/dispatch-payload')
  dispatchPayload(@Param('id') id: string) {
    return this.submissionsService.buildDispatchPayload(id)
  }

  @Post(':id/runner-result')
  runnerResult(
    @Param('id') id: string,
    @Body() input: RunnerResultDto,
    @Headers('x-runner-token') runnerToken?: string,
  ) {
    const expectedToken = process.env.RUNNER_WEBHOOK_TOKEN
    if (expectedToken && expectedToken !== runnerToken) {
      throw new UnauthorizedException('Invalid runner token')
    }

    return this.submissionsService.applyRunnerResult(id, input)
  }
}
