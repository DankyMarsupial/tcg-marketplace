-- CreateEnum
CREATE TYPE "AccountType" AS ENUM ('BUYER', 'SELLER');

-- AlterTable
ALTER TABLE "User" ADD COLUMN     "accountType" "AccountType" DEFAULT 'BUYER',
ADD COLUMN     "ownsStore" BOOLEAN DEFAULT false,
ADD COLUMN     "passwordHash" TEXT,
ADD COLUMN     "storeLocation" TEXT,
ADD COLUMN     "storeName" TEXT;
