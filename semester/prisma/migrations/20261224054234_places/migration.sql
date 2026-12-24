-- CreateTable
CREATE TABLE "Place" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "name" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    CONSTRAINT "Place_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_Pig" (
    "distinctiveMark" TEXT NOT NULL DEFAULT '',
    "placeId" TEXT,
    "id" TEXT NOT NULL PRIMARY KEY,
    "name" TEXT NOT NULL,
    "color" TEXT NOT NULL,
    "ageMonths" INTEGER NOT NULL,
    "weightKg" REAL NOT NULL,
    "description" TEXT NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "userId" TEXT NOT NULL,
    CONSTRAINT "Pig_placeId_fkey" FOREIGN KEY ("placeId") REFERENCES "Place" ("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "Pig_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);
INSERT INTO "new_Pig" ("ageMonths", "color", "createdAt", "description", "id", "name", "userId", "weightKg") SELECT "ageMonths", "color", "createdAt", "description", "id", "name", "userId", "weightKg" FROM "Pig";
DROP TABLE "Pig";
ALTER TABLE "new_Pig" RENAME TO "Pig";
CREATE INDEX "Pig_placeId_idx" ON "Pig"("placeId");
CREATE INDEX "Pig_userId_idx" ON "Pig"("userId");
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;

-- CreateIndex
CREATE INDEX "Place_userId_idx" ON "Place"("userId");
