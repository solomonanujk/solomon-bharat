-- CreateTable
CREATE TABLE "catalog_leads" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "phone" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "catalog_leads_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "catalog_leads_createdAt_idx" ON "catalog_leads"("createdAt");
