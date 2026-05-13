import { Injectable } from '@nestjs/common';
import { PrismaService } from '@/prisma/prisma.service';

@Injectable()
export class MetricasService {
  constructor(private prisma: PrismaService) {}

  async getExposureSummary() {
    const [total, remoto, noAuth, mix] = await Promise.all([
      this.prisma.metric.count(),

      this.prisma.metric.count({
        where: { acceso_remoto: true },
      }),

      this.prisma.metric.count({
        where: { sin_auth: true },
      }),

      this.prisma.metric.count({
        where: {
          acceso_remoto: true,
          sin_auth: true,
        },
      }),
    ]);

    return {
      total_analizados: total,
      acceso_remoto_total: remoto,
      sin_autenticacion_total: noAuth,
      ambas_exposiciones: mix,
      porcentaje_riesgo_expuesto: total > 0 ? (mix / total) * 100 : 0,
    };
  }

  async getDashboardStats() {
    const [allCweStats, exposure] = await Promise.all([
      this.fetchAllCweStats(),
      this.getExposureSummary(),
    ]);

    const topCwes = allCweStats.slice(0, 10);

    const topSeverity = [...allCweStats]
      .sort((a, b) => (b._avg.score_base || 0) - (a._avg.score_base || 0))
      .slice(0, 5);

    const riskMatrix = allCweStats
      .map((stat) => ({
        cwe_id: stat.cwe_id,
        frecuencia: stat._count.cve_id,
        promedio: Number(stat._avg.score_base?.toFixed(2) || 0),
        score_riesgo: Number(
          (stat._count.cve_id * (stat._avg.score_base || 0)).toFixed(2),
        ),
      }))
      .sort((a, b) => b.score_riesgo - a.score_riesgo)
      .slice(0, 10);

    return {
      topCwes,
      topSeverity,
      exposure,
      riskMatrix,
    };
  }

  private async fetchAllCweStats() {
    return await this.prisma.metric.groupBy({
      by: ['cwe_id'],
      where: {
        score_base: { not: null },
        NOT: [{ cwe_id: null }, { cwe_id: 'NVD-CWE-noinfo' }],
      },
      _avg: {
        score_base: true,
      },
      _count: {
        cve_id: true,
      },
      orderBy: {
        _count: {
          cve_id: 'desc',
        },
      },
    });
  }
}
