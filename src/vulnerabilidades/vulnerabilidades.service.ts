import {
  Injectable,
  BadRequestException,
  ConflictException,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { CreateVulnerabilityDto } from './dto/create-vulnerabilidade.dto';
import { UpdateVulnerabilidadeDto } from './dto/update-vulnerabilidade.dto';
import { SearchVulnerabilityDto } from './dto/vulnerability-query.dto';

@Injectable()
export class VulnerabilidadesService {
  constructor(private prisma: PrismaService) {}
  async create(createDto: CreateVulnerabilityDto) {
    const { cve_id, fecha_publicado, ...data } = createDto;

    const existing = await this.prisma.vulnerability.findUnique({
      where: { cve_id },
    });

    if (existing) {
      throw new ConflictException(
        `La vulnerabilidad con ID ${cve_id} ya existe en el sistema.`,
      );
    }

    try {
      const complejidadCalculada = this.categorizarComplejidad(
        createDto.exploitability_score,
      );
      const severidadCalculada = this.categorizarSeveridadBase(
        createDto.score_base,
      );
      const impcatoCalculada = this.categorizarImpacto(createDto.impact_score);
      const newVulnerability = await this.prisma.vulnerability.create({
        data: {
          ...data,
          cve_id,
          complejidad: complejidadCalculada,
          impacto: impcatoCalculada,
          severidad_base: severidadCalculada,
          fecha_publicado: fecha_publicado
            ? new Date(fecha_publicado)
            : new Date(),
        },
      });

      return newVulnerability;
    } catch (error) {
      console.error('Error creando CVE:', error);
      throw new InternalServerErrorException(
        'Error inesperado al guardar la vulnerabilidad.',
      );
    }
  }

  async findAll(searchDto: SearchVulnerabilityDto) {
    const { page = 1, limit = 20, sortBy, sortOrder, ...filters } = searchDto;

    const where = this.prepareWhere(filters);

    console.log(where);

    const [data, total] = await Promise.all([
      this.prisma.vulnerability.findMany({
        skip: (page - 1) * limit,
        take: limit,
        where,
        orderBy: { [sortBy as string]: sortOrder },
      }),
      this.prisma.vulnerability.count({
        where,
      }),
    ]);

    return {
      data,
      meta: {
        total,
        page,
        lastPage: Math.ceil(total / limit),
      },
    };
  }

  async findOne(cve_id: string) {
    const vulnerability = await this.prisma.vulnerability.findUnique({
      where: { cve_id },
    });

    if (!vulnerability) {
      throw new NotFoundException(
        `La vulnerabilidad con ID ${cve_id} no existe.`,
      );
    }

    return vulnerability;
  }

  async update(cve_id: string, updateDto: UpdateVulnerabilidadeDto) {
    const vulnerability = await this.prisma.vulnerability.findUnique({
      where: { cve_id },
    });

    if (!vulnerability) {
      throw new NotFoundException(`Vulnerabilidad ${cve_id} no encontrada.`);
    }

    const { fecha_publicado, ...restOfData } = updateDto;

    return await this.prisma.vulnerability.update({
      where: { cve_id },
      data: {
        ...restOfData,
        ...(fecha_publicado && { fecha_publicado: new Date(fecha_publicado) }),
      },
    });
  }

  async remove(cve_id: string) {
    const vulnerability = await this.prisma.vulnerability.findUnique({
      where: { cve_id },
    });

    if (!vulnerability) {
      throw new NotFoundException(`Vulnerabilidad ${cve_id} no encontrada.`);
    }

    await this.prisma.vulnerability.delete({
      where: { cve_id },
    });

    return {
      message: `La vulnerabilidad ${cve_id} ha sido eliminada correctamente.`,
    };
  }

  private prepareWhere(
    searchDto: SearchVulnerabilityDto,
  ): Prisma.VulnerabilityWhereInput {
    const { page, limit, search, min_score, max_score, ...filters } = searchDto;
    const where: Prisma.VulnerabilityWhereInput = {};

    if (search) {
      where.OR = [
        { cve_id: { contains: search, mode: 'insensitive' } },
        { cwe_principal: { contains: search, mode: 'insensitive' } },
      ];
    }

    if (
      min_score !== undefined &&
      max_score !== undefined &&
      min_score > max_score
    ) {
      throw new BadRequestException(
        'El score mínimo no puede ser mayor al máximo',
      );
    }

    if (min_score !== undefined || max_score !== undefined) {
      where.score_base = {
        ...(min_score !== undefined && { gte: min_score }),
        ...(max_score !== undefined && { lte: max_score }),
      };
    }

    Object.entries(filters).forEach(([key, value]) => {
      if (value === undefined || value === null || value === '') return;

      const field = key as keyof Prisma.VulnerabilityWhereInput;

      if (typeof value === 'string') {
        (where as Record<keyof Prisma.VulnerabilityWhereInput, any>)[field] = {
          equals: value,
        };
      } else {
        (where as Record<keyof Prisma.VulnerabilityWhereInput, any>)[field] =
          value;
      }
    });

    return where;
  }

  private categorizarComplejidad(score: number | null | undefined): string {
    if (score === null || score === undefined) return 'Pendiente';
    if (score >= 3.0) return 'LOW';
    if (score >= 1.5) return 'MEDIUM';
    return 'HIGH';
  }

  private categorizarImpacto(score: number | null | undefined): string {
    if (score === null || score === undefined) return 'Pendiente';
    if (score >= 5.5) return 'CRITICAL';
    if (score >= 3.5) return 'HIGH';
    if (score >= 1.0) return 'MEDIUM';
    return 'LOW';
  }

  private categorizarSeveridadBase(score: number | null | undefined): string {
    if (score === null || score === undefined) return 'Pendiente';
    if (score >= 9.0) return 'CRITICAL';
    if (score >= 7.0) return 'HIGH';
    if (score >= 4.0) return 'MEDIUM';
    return 'LOW';
  }
}
