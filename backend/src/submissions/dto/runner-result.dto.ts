import { IsIn, IsOptional, IsString, IsUrl } from 'class-validator'

export class RunnerResultDto {
  @IsIn(['validated', 'rejected'])
  status!: 'validated' | 'rejected'

  @IsOptional()
  @IsUrl({ require_tld: false })
  ciRunUrl?: string

  @IsOptional()
  @IsString()
  summary?: string
}
