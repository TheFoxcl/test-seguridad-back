import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { VulnerabilidadesModule } from './vulnerabilidades/vulnerabilidades.module';
import { MetricasModule } from './metricas/metricas.module';
import { SoftwareAfectadoModule } from './software-afectado/software-afectado.module';

@Module({
  imports: [VulnerabilidadesModule, MetricasModule, SoftwareAfectadoModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
