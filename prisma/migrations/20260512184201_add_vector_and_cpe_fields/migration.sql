/*
  Warnings:

  - You are about to drop the column `fecha_publica` on the `Vulnerability` table. All the data in the column will be lost.
  - You are about to drop the column `timeline_explota` on the `Vulnerability` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "Vulnerability" DROP COLUMN "fecha_publica",
DROP COLUMN "timeline_explota",
ADD COLUMN     "cpe_criteria" TEXT,
ADD COLUMN     "cvss_vector" TEXT,
ADD COLUMN     "fecha_publicado" TIMESTAMP(3),
ADD COLUMN     "timeline_explotacion" TEXT;
