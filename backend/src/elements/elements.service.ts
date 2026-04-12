import { Injectable, NotFoundException } from '@nestjs/common'
import { ELEMENTS_SEED } from './elements.seed'
import type { ElementRecord } from './elements.types'

@Injectable()
export class ElementsService {
  findAll(): ElementRecord[] {
    return ELEMENTS_SEED
  }

  findBySlug(slug: string): ElementRecord {
    const record = ELEMENTS_SEED.find((item) => item.slug === slug)
    if (!record) {
      throw new NotFoundException(`Element ${slug} not found`)
    }

    return record
  }
}
