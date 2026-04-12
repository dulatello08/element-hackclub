import { Controller, Get, Param } from '@nestjs/common'
import { ElementsService } from './elements.service'

@Controller('api/elements')
export class ElementsController {
  constructor(private readonly elementsService: ElementsService) {}

  @Get()
  findAll() {
    return this.elementsService.findAll()
  }

  @Get(':slug')
  findBySlug(@Param('slug') slug: string) {
    return this.elementsService.findBySlug(slug)
  }
}
