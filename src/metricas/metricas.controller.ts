import { Controller, Get } from '@nestjs/common';
import { MetricasService } from './metricas.service';
import { ApiTags, ApiOperation } from '@nestjs/swagger';

@ApiTags('Estadísticas y Métricas') // Esto agrupa los endpoints en Swagger
@Controller('metricas')
export class MetricasController {
  constructor(private readonly metricasService: MetricasService) {}

  @Get('dashboard')
  @ApiOperation({
    summary: 'Obtiene todas las estadísticas consolidadas para el Dashboard',
  })
  async getStats() {
    return this.metricasService.getDashboardStats();
  }

  @Get('top-cwes-exponsure')
  @ApiOperation({ summary: 'Listado de los 10 CWEs más frecuentes' })
  async getTopExponsure() {
    return this.metricasService.getExposureSummary();
  }
}
