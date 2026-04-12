import { Controller, Get } from '@nestjs/common'
import { ContributionsService } from './contributions.service'

@Controller('api/contributions')
export class ContributionsController {
  constructor(private readonly contributionsService: ContributionsService) {}

  @Get()
  findAll() {
    return this.contributionsService.findAll()
  }
}
