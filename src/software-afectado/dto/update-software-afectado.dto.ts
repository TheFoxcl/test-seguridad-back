import { PartialType } from '@nestjs/mapped-types';
import { CreateSoftwareAfectadoDto } from './create-software-afectado.dto';

export class UpdateSoftwareAfectadoDto extends PartialType(CreateSoftwareAfectadoDto) {}
