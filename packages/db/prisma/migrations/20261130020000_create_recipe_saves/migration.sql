CREATE TABLE "RecipeSave" (
    "id" TEXT NOT NULL,
    "userId" TEXT,
    "guestId" UUID,
    "recipeId" INTEGER NOT NULL,
    "savedAt" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "RecipeSave_pkey" PRIMARY KEY ("id"),
    CONSTRAINT "RecipeSave_exactly_one_owner" CHECK (("userId" IS NOT NULL) <> ("guestId" IS NOT NULL))
);

CREATE UNIQUE INDEX "RecipeSave_userId_recipeId_key" ON "RecipeSave"("userId", "recipeId");
CREATE UNIQUE INDEX "RecipeSave_guestId_recipeId_key" ON "RecipeSave"("guestId", "recipeId");
CREATE INDEX "RecipeSave_recipeId_idx" ON "RecipeSave"("recipeId");

ALTER TABLE "RecipeSave" ADD CONSTRAINT "RecipeSave_userId_fkey"
    FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
