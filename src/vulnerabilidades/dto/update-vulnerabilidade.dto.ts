import { PartialType } from '@nestjs/mapped-types';
import { CreateVulnerabilityDto } from './create-vulnerabilidade.dto';

export class UpdateVulnerabilidadeDto extends PartialType(
  CreateVulnerabilityDto,
) {}
