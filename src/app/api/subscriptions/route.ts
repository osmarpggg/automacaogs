import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";
import { addDays } from "date-fns";
import { z } from "zod";

const schema = z.object({
  customerId: z.string(),
  planId: z.string(),
  activatedAt: z.string().datetime().optional(),
  autoRenew: z.boolean().default(false)
});

export async function GET() {
  const subscriptions = await prisma.subscription.findMany({
    include: { customer: true, plan: true },
    orderBy: { expiresAt: "asc" }
  });
  return NextResponse.json(subscriptions);
}

export async function POST(request: Request) {
  const payload = schema.parse(await request.json());
  const plan = await prisma.plan.findUniqueOrThrow({ where: { id: payload.planId } });
  const startDate = payload.activatedAt ? new Date(payload.activatedAt) : new Date();
  const expiresAt = addDays(startDate, plan.durationDays);

  const created = await prisma.$transaction(async (tx) => {
    const subscription = await tx.subscription.create({
      data: { customerId: payload.customerId, planId: payload.planId, activatedAt: startDate, expiresAt, amountCents: plan.priceCents, autoRenew: payload.autoRenew }
    });

    await tx.payment.create({
      data: { customerId: payload.customerId, subscriptionId: subscription.id, amountCents: plan.priceCents, description: `Assinatura ${plan.name}` }
    });

    return subscription;
  });

  return NextResponse.json(created, { status: 201 });
}
