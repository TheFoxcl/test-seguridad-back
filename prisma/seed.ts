import { PrismaClient } from '@prisma/client';
import * as fs from 'fs';
import * as path from 'path';
import { PrismaPg } from '@prisma/adapter-pg';
import 'dotenv/config';

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL,
});

const prisma = new PrismaClient({
  adapter,
});

async function main() {
  const readJson = (file: string) =>
    JSON.parse(
      fs.readFileSync(
        path.resolve(__dirname, '../../shared_data', file),
        'utf-8',
      ),
    );

  const vuls = readJson('vulnerabilidades_main.json');
  const metrics = readJson('correlacion_cwe_cve.json');
  const software = readJson('ranking_software.json');

  await prisma.vulnerability.createMany({ data: vuls, skipDuplicates: true });
  await prisma.metric.createMany({ data: metrics, skipDuplicates: true });
  await prisma.softwareRanking.createMany({
    data: software,
    skipDuplicates: true,
  });
}

main().finally(() => prisma.$disconnect());
