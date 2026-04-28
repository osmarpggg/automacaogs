import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";
import { addDays } from "date-fns";
import { z } from "zod";

const renewalSchema = z.object({
  customerId: z.string(),
  planId: z.string(),
  sendWhatsapp: z.boolean().default(true)
});

export async function POST(request: Request) {
  const payload = renewalSchema.parse(await request.json());
  const customer = await prisma.customer.findUniqueOrThrow({ where: { id: payload.customerId } });
  const plan = await prisma.plan.findUniqueOrThrow({ where: { id: payload.planId } });

  const now = new Date();
  const expiresAt = addDays(now, plan.durationDays);

  const result = await prisma.$transaction(async (tx) => {
    const subscription = await tx.subscription.create({
      data: { customerId: customer.id, planId: plan.id, activatedAt: now, expiresAt, amountCents: plan.priceCents, status: "ACTIVE" }
    });

    await tx.customer.update({ where: { id: customer.id }, data: { status: "ACTIVE" } });
    await tx.payment.create({
      data: { customerId: customer.id, subscriptionId: subscription.id, amountCents: plan.priceCents, description: `Renovação ${plan.name}` }
    });

    if (payload.sendWhatsapp) {
      const message = `✅ Renovação confirmada! Plano ${plan.name} ativo até ${expiresAt.toLocaleDateString("pt-BR")}.`;
      await tx.whatsAppMessage.create({
        data: { customerId: customer.id, type: "renewal_confirmation", content: message, status: "queued" }
      });
    }

    return subscription;
  });

  return NextResponse.json({ subscriptionId: result.id, waDirectLink: `https://wa.me/${customer.whatsapp.replace(/\D/g, "")}` });
}
