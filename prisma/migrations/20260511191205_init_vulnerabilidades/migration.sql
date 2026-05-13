-- CreateTable
CREATE TABLE "Vulnerability" (
    "cve_id" TEXT NOT NULL,
    "fecha_publica" TIMESTAMP(3),
    "descripcion" TEXT,
    "severidad_base" TEXT,
    "score_base" DOUBLE PRECISION,
    "complejidad" TEXT,
    "exploitability_score" DOUBLE PRECISION,
    "impacto" TEXT,
    "impact_score" DOUBLE PRECISION,
    "es_weaponized" BOOLEAN NOT NULL DEFAULT false,
    "acceso_remoto" BOOLEAN NOT NULL DEFAULT false,
    "sin_auth" BOOLEAN NOT NULL DEFAULT false,
    "salto_alcance" BOOLEAN NOT NULL DEFAULT false,
    "timeline_explota" TEXT,
    "cwe_principal" TEXT,

    CONSTRAINT "Vulnerability_pkey" PRIMARY KEY ("cve_id")
);

-- CreateTable
CREATE TABLE "Metric" (
    "cve_id" TEXT NOT NULL,
    "cwe_id" TEXT,
    "score_base" DOUBLE PRECISION,
    "impact_score" DOUBLE PRECISION,
    "exploitability_score" DOUBLE PRECISION,
    "acceso_remoto" BOOLEAN NOT NULL DEFAULT false,
    "sin_auth" BOOLEAN NOT NULL DEFAULT false,

    CONSTRAINT "Metric_pkey" PRIMARY KEY ("cve_id")
);

-- CreateTable
CREATE TABLE "SoftwareRanking" (
    "id" SERIAL NOT NULL,
    "cve_id" TEXT NOT NULL,
    "vendor" TEXT,
    "product" TEXT,

    CONSTRAINT "SoftwareRanking_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "Metric" ADD CONSTRAINT "Metric_cve_id_fkey" FOREIGN KEY ("cve_id") REFERENCES "Vulnerability"("cve_id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "SoftwareRanking" ADD CONSTRAINT "SoftwareRanking_cve_id_fkey" FOREIGN KEY ("cve_id") REFERENCES "Vulnerability"("cve_id") ON DELETE RESTRICT ON UPDATE CASCADE;
