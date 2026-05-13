import { Controller, Get } from '@nestjs/common';
import { ApiOperation } from '@nestjs/swagger';
import { SoftwareAfectadoService } from './software-afectado.service';

@Controller('software-afectado')
export class SoftwareAfectadoController {
  constructor(
    private readonly softwareAfectadoService: SoftwareAfectadoService,
  ) {}

  @Get('CPE-ranking')
  @ApiOperation({
    summary: 'Obtiene todas las estadísticas consolidadas para el CPE-ranking',
  })
  async getCPERanking() {
    return this.softwareAfectadoService.getCpeRanking();
  }

  // @Post()
  // create(@Body() createSoftwareAfectadoDto: CreateSoftwareAfectadoDto) {
  //   return this.softwareAfectadoService.create(createSoftwareAfectadoDto);
  // }

  // @Get()
  // findAll() {
  //   return this.softwareAfectadoService.findAll();
  // }

  // @Get(':id')
  // findOne(@Param('id') id: string) {
  //   return this.softwareAfectadoService.findOne(+id);
  // }

  // @Patch(':id')
  // update(@Param('id') id: string, @Body() updateSoftwareAfectadoDto: UpdateSoftwareAfectadoDto) {
  //   return this.softwareAfectadoService.update(+id, updateSoftwareAfectadoDto);
  // }

  // @Delete(':id')
  // remove(@Param('id') id: string) {
  //   return this.softwareAfectadoService.remove(+id);
  // }
}
