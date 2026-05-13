import { Injectable } from '@nestjs/common';
import { PrismaService } from '@/prisma/prisma.service';

@Injectable()
export class SoftwareAfectadoService {
  constructor(private prisma: PrismaService) {}

  async getCpeRanking() {
    const rawData = await this.prisma.softwareRanking.groupBy({
      by: ['tipo', 'vendor', 'product', 'criteria'],
      _count: {
        cve_id: true,
      },
      orderBy: {
        _count: {
          cve_id: 'desc',
        },
      },
      take: 10,
    });
    return rawData.map((item) => {
      const typeMap: Record<string, string> = {
        a: 'Aplicación',
        o: 'S.O.',
        h: 'Hardware',
      };

      return {
        tipo: typeMap[item.tipo || ''] || 'Otro',
        vendor: item.vendor,
        producto: item.product,
        cpe_criterio: item.criteria,
        vulnerabilidades: item._count?.cve_id ?? 0,
      };
    });
  }
}
