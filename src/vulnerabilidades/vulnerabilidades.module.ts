import { Module } from '@nestjs/common';
import { VulnerabilidadesService } from './vulnerabilidades.service';
import { VulnerabilidadesController } from './vulnerabilidades.controller';
import { PrismaModule } from '@/prisma/prisma.module';

@Module({
  imports: [PrismaModule],
  controllers: [VulnerabilidadesController],
  providers: [VulnerabilidadesService],
})
export class VulnerabilidadesModule {}
