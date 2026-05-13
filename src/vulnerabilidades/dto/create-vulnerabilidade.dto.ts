import { ApiProperty } from '@nestjs/swagger';
import {
  IsString,
  IsOptional,
  IsNumber,
  IsBoolean,
  IsDateString,
  IsNotEmpty,
  Min,
  Max,
  MinLength,
  MaxLength,
  Matches,
} from 'class-validator';

export class CreateVulnerabilityDto {
  @ApiProperty({
    example: 'CVE-2024-5678',
    description: 'El ID único de la vulnerabilidad',
  })
  @IsString()
  @IsNotEmpty()
  @MinLength(13)
  @MaxLength(20)
  @Matches(/^CVE-\d{4}-\d{4,}$/, {
    message: 'El formato del ID no es válido. Debe ser como CVE-2024-5678.',
  })
  cve_id!: string;

  @ApiProperty({ required: true, example: '2026-05-11T00:00:00Z' })
  @IsOptional()
  @IsDateString()
  fecha_publicado?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  descripcion?: string;

  @ApiProperty({ default: false, description: '¿Es parte del catálogo CISA?' })
  @IsOptional()
  @IsBoolean()
  cisa: boolean = false;

  @ApiProperty({ default: false, description: '¿Tiene templates en Nuclei?' })
  @IsOptional()
  @IsBoolean()
  nuclei: boolean = false;

  @ApiProperty({ default: false, description: '¿Está catalogado en NIST?' })
  @IsOptional()
  @IsBoolean()
  nist: boolean = false;

  @ApiProperty({ default: false, description: '¿Se explota activamente?' })
  @IsOptional()
  @IsBoolean()
  known_exploited: boolean = false;

  @ApiProperty({
    required: false,
    description: 'ID o ruta del template de Nuclei',
  })
  @IsOptional()
  @IsString()
  nuclei_template?: string;

  @ApiProperty({
    required: false,
    description: 'Vector CVSS (Ej: CVSS:3.1/AV:N...)',
  })
  @IsOptional()
  @IsString()
  vector?: string;

  @ApiProperty({ required: false, description: 'Criterio CPE del software' })
  @IsOptional()
  @IsString()
  criteria?: string;

  @ApiProperty({ required: true, example: 7.5 })
  @IsOptional()
  @IsNumber()
  @Min(0)
  @Max(10)
  score_base?: number;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsNumber()
  exploitability_score?: number;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsNumber()
  impact_score?: number;

  @ApiProperty({ default: false })
  @IsBoolean()
  es_weaponized: boolean = false;

  @ApiProperty({ default: false })
  @IsBoolean()
  acceso_remoto: boolean = false;

  @ApiProperty({ default: false })
  @IsBoolean()
  sin_auth: boolean = false;

  @ApiProperty({ default: false })
  @IsBoolean()
  salto_alcance: boolean = false;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  timeline_explotacion?: string;

  @ApiProperty({ required: true })
  @IsOptional()
  @IsString()
  @MinLength(5)
  @MaxLength(20)
  @Matches(/^(CWE-\d+|NVD-CWE-noinfo)$/, {
    message: 'El formato debe ser CWE-XXXX o exactamente NVD-CWE-noinfo',
  })
  cwe_principal?: string;
}
