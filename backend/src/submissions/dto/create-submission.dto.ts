import { IsNumber, IsOptional, IsString, IsUrl, Max, Min } from 'class-validator'

export class CreateSubmissionDto {
  @IsString()
  elementSlug!: string

  @IsString()
  contributor!: string

  @IsUrl({ require_tld: false })
  repositoryUrl!: string

  @IsNumber()
  @Min(0.25)
  @Max(80)
  trackingHours!: number

  @IsOptional()
  @IsString()
  notes?: string
}
