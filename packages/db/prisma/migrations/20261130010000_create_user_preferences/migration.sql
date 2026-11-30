-- CreateEnum
CREATE TYPE "DietStyle" AS ENUM ('any', 'vegetarian', 'non-vegetarian', 'vegan', 'pescatarian');

-- CreateEnum
CREATE TYPE "FreeFrom" AS ENUM ('dairy-free', 'gluten-free');

-- CreateTable
CREATE TABLE "UserPreference" (
    "id" TEXT NOT NULL,
    "userId" TEXT,
    "guestId" UUID,
    "dietStyle" "DietStyle" NOT NULL DEFAULT 'any',
    "freeFrom" "FreeFrom"[] NOT NULL DEFAULT ARRAY[]::"FreeFrom"[],
    "createdAt" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMPTZ(3) NOT NULL,

    CONSTRAINT "UserPreference_pkey" PRIMARY KEY ("id"),
    CONSTRAINT "UserPreference_exactly_one_owner" CHECK (("userId" IS NOT NULL) <> ("guestId" IS NOT NULL))
);

-- CreateIndex
CREATE UNIQUE INDEX "UserPreference_userId_key" ON "UserPreference"("userId");

-- CreateIndex
CREATE UNIQUE INDEX "UserPreference_guestId_key" ON "UserPreference"("guestId");

-- AddForeignKey
ALTER TABLE "UserPreference" ADD CONSTRAINT "UserPreference_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
