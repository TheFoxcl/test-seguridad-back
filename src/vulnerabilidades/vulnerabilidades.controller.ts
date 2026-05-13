import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Query,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { VulnerabilidadesService } from './vulnerabilidades.service';
import { CreateVulnerabilityDto } from './dto/create-vulnerabilidade.dto';
import { UpdateVulnerabilidadeDto } from './dto/update-vulnerabilidade.dto';
import { SearchVulnerabilityDto } from './dto/vulnerability-query.dto';

@ApiTags('vulnerabilities')
@Controller('vulnerabilidades')
export class VulnerabilidadesController {
  constructor(
    private readonly vulnerabilidadesService: VulnerabilidadesService,
  ) {}

  @Post()
  create(@Body() CreateVulnerabilityDto: CreateVulnerabilityDto) {
    return this.vulnerabilidadesService.create(CreateVulnerabilityDto);
  }

  @Get()
  @ApiOperation({
    summary: 'Obtener todas las vulnerabilidades con filtros y paginación',
  })
  @ApiResponse({
    status: 200,
    description: 'Lista filtrada y paginada con éxito.',
  })
  findAll(@Query() searchDto: SearchVulnerabilityDto) {
    return this.vulnerabilidadesService.findAll(searchDto);
  }

  @Get(':cve_id')
  @ApiOperation({
    summary: 'Obtener el detalle de una vulnerabilidad específica',
  })
  findOne(@Param('cve_id') cve_id: string) {
    return this.vulnerabilidadesService.findOne(cve_id);
  }

  @Patch(':cve_id')
  update(
    @Param('cve_id') cve_id: string,
    @Body() updateVulnerabilityDto: UpdateVulnerabilidadeDto,
  ) {
    return this.vulnerabilidadesService.update(cve_id, updateVulnerabilityDto);
  }

  @Delete(':cve_id')
  remove(@Param('cve_id') cve_id: string) {
    return this.vulnerabilidadesService.remove(cve_id);
  }
}
