import { PrismaClient } from "@prisma/client";
import { hash } from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  const passwordHash = await hash("admin123", 10);

  await prisma.user.upsert({
    where: { email: "admin@iptv.local" },
    update: {},
    create: { name: "Administrador", email: "admin@iptv.local", passwordHash, role: "OWNER" }
  });

  await prisma.plan.createMany({
    data: [
      { name: "Mensal", priceCents: 2990, durationDays: 30, screens: 1, description: "Plano básico" },
      { name: "Trimestral", priceCents: 7990, durationDays: 90, screens: 2, description: "Plano recomendado" },
      { name: "Anual", priceCents: 29990, durationDays: 365, screens: 4, description: "Melhor custo-benefício" }
    ],
    skipDuplicates: true
  });
}

main().finally(() => prisma.$disconnect());
