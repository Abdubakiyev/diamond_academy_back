-- CreateEnum
CREATE TYPE "AttemptMode" AS ENUM ('TIMED', 'PRACTICE');

-- AlterEnum
ALTER TYPE "ExamType" ADD VALUE 'PRACTICE';

-- AlterTable
ALTER TABLE "Exam" ADD COLUMN     "practiceSkill" "Skill";

-- AlterTable
ALTER TABLE "ExamAttempt" ADD COLUMN     "mode" "AttemptMode" NOT NULL DEFAULT 'TIMED';

-- CreateIndex
CREATE INDEX "Exam_type_practiceSkill_idx" ON "Exam"("type", "practiceSkill");

-- CreateIndex
CREATE INDEX "ExamAttempt_userId_mode_idx" ON "ExamAttempt"("userId", "mode");
