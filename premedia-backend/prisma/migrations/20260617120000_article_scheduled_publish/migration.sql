-- AlterEnum
ALTER TYPE "PublishStatus" ADD VALUE IF NOT EXISTS 'scheduled';

-- AlterTable
ALTER TABLE "Article" ADD COLUMN IF NOT EXISTS "publishAt" TIMESTAMP(3);
