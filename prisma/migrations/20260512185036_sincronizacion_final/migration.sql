/*
  Warnings:

  - You are about to drop the column `cpe_criteria` on the `Vulnerability` table. All the data in the column will be lost.
  - You are about to drop the column `cvss_vector` on the `Vulnerability` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "Vulnerability" DROP COLUMN "cpe_criteria",
DROP COLUMN "cvss_vector",
ADD COLUMN     "cisa" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "criteria" TEXT,
ADD COLUMN     "known_exploited" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "nist" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "nuclei" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "nuclei_template" TEXT,
ADD COLUMN     "vector" TEXT;
