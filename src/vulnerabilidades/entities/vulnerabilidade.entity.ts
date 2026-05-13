import { ApiProperty } from '@nestjs/swagger';

export class VulnerabilityEntity {
  @ApiProperty()
  cve_id!: string;

  @ApiProperty({ required: false, nullable: true })
  fecha_publicado?: Date;

  @ApiProperty({ required: false })
  descripcion?: string;

  @ApiProperty({ required: false })
  severidad_base?: string;

  @ApiProperty({ required: false })
  score_base?: number;

  @ApiProperty({ required: false })
  complejidad?: string;

  @ApiProperty({ required: false })
  exploitability_score?: number;

  @ApiProperty({ required: false })
  impacto?: string;

  @ApiProperty({ required: false })
  impact_score?: number;

  @ApiProperty()
  es_weaponized!: boolean;

  @ApiProperty()
  acceso_remoto!: boolean;

  @ApiProperty()
  sin_auth!: boolean;

  @ApiProperty()
  salto_alcance!: boolean;

  @ApiProperty({ required: false })
  timeline_explotacion?: string;

  @ApiProperty({ required: false })
  cwe_principal?: string;

  @ApiProperty({ description: 'Indica si es de CISA KEV' })
  cisa!: boolean;

  @ApiProperty({ description: 'Indica si tiene template de Nuclei' })
  nuclei!: boolean;

  @ApiProperty({ description: 'Indica si proviene de NIST' })
  nist!: boolean;

  @ApiProperty({ description: '¿Se está explotando activamente?' })
  known_exploited!: boolean;

  @ApiProperty({ required: false, nullable: true })
  nuclei_template?: string;

  @ApiProperty({ required: false, description: 'Vector CVSS completo' })
  vector?: string;

  @ApiProperty({
    required: false,
    description: 'Criterio CPE de software afectado',
  })
  criteria?: string;
}
