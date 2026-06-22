-- AlterTable
ALTER TABLE "Category" ADD COLUMN IF NOT EXISTS "accentColor" TEXT NOT NULL DEFAULT '#E85D2C';

-- AlterTable
ALTER TABLE "ServiceTimelineItem" ADD COLUMN IF NOT EXISTS "icon" TEXT NOT NULL DEFAULT 'Building';
