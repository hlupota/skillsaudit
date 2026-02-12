-- CreateTable
CREATE TABLE "Employee" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "firstName" TEXT NOT NULL,
    "lastName" TEXT NOT NULL,
    "gender" TEXT,
    "ageRange" TEXT,
    "email" TEXT,
    "phone" TEXT,
    "province" TEXT NOT NULL,
    "district" TEXT NOT NULL,
    "cluster" TEXT NOT NULL,
    "department" TEXT NOT NULL,
    "position" TEXT NOT NULL,
    "grade" TEXT,
    "trainingNeeds" TEXT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);

-- CreateTable
CREATE TABLE "SkillEntry" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "name" TEXT NOT NULL,
    "proficiency" TEXT NOT NULL,
    "employeeIdTechnical" TEXT,
    "employeeIdBusiness" TEXT,
    "employeeIdSoft" TEXT,
    CONSTRAINT "SkillEntry_employeeIdTechnical_fkey" FOREIGN KEY ("employeeIdTechnical") REFERENCES "Employee" ("id") ON DELETE SET NULL ON UPDATE CASCADE,
    CONSTRAINT "SkillEntry_employeeIdBusiness_fkey" FOREIGN KEY ("employeeIdBusiness") REFERENCES "Employee" ("id") ON DELETE SET NULL ON UPDATE CASCADE,
    CONSTRAINT "SkillEntry_employeeIdSoft_fkey" FOREIGN KEY ("employeeIdSoft") REFERENCES "Employee" ("id") ON DELETE SET NULL ON UPDATE CASCADE
);

-- CreateIndex
CREATE UNIQUE INDEX "Employee_email_key" ON "Employee"("email");
