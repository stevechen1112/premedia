-- Unify accounts: all users can access the admin panel
ALTER TABLE "User" ALTER COLUMN "role" SET DEFAULT 'admin';
UPDATE "User" SET "role" = 'admin' WHERE "role" = 'user';
