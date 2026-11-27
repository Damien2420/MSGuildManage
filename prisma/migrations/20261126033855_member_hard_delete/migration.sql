/*
  Warnings:

  - You are about to drop the column `isActive` on the `Member` table. All the data in the column will be lost.
  - Added the required column `memberName` to the `ActivityRecord` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "ActivityRecord" DROP CONSTRAINT "ActivityRecord_memberId_fkey";

-- AlterTable
ALTER TABLE "ActivityRecord" ADD COLUMN     "memberName" TEXT,
ALTER COLUMN "memberId" DROP NOT NULL;

UPDATE "ActivityRecord" AS record
SET "memberName" = member."name"
FROM "Member" AS member
WHERE record."memberId" = member."id";

ALTER TABLE "ActivityRecord" ALTER COLUMN "memberName" SET NOT NULL;

-- AlterTable
ALTER TABLE "Member" DROP COLUMN "isActive";

-- AddForeignKey
ALTER TABLE "ActivityRecord" ADD CONSTRAINT "ActivityRecord_memberId_fkey" FOREIGN KEY ("memberId") REFERENCES "Member"("id") ON DELETE SET NULL ON UPDATE CASCADE;
