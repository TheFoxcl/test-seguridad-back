import { Module } from '@nestjs/common';
import { SoftwareAfectadoService } from './software-afectado.service';
import { SoftwareAfectadoController } from './software-afectado.controller';

@Module({
  controllers: [SoftwareAfectadoController],
  providers: [SoftwareAfectadoService],
})
export class SoftwareAfectadoModule {}
