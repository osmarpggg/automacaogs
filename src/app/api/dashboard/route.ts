import { prisma } from "@/lib/prisma";
import { endOfDay, addDays, startOfMonth } from "date-fns";
import { NextResponse } from "next/server";

export async function GET() {
  const now = new Date();
  const todayEnd = endOfDay(now);
  const sevenDays = addDays(now, 7);
  const monthStart = startOfMonth(now);

  const [active, dueToday, dueNext7, monthlyRevenue] = await Promise.all([
    prisma.customer.count({ where: { status: "ACTIVE" } }),
    prisma.subscription.count({ where: { expiresAt: { lte: todayEnd }, status: "ACTIVE" } }),
    prisma.subscription.count({ where: { expiresAt: { gt: todayEnd, lte: sevenDays }, status: "ACTIVE" } }),
    prisma.payment.aggregate({ where: { paidAt: { gte: monthStart } }, _sum: { amountCents: true } })
  ]);

  return NextResponse.json({
    activeCustomers: active,
    expiringToday: dueToday,
    expiringNext7Days: dueNext7,
    monthlyRevenueCents: monthlyRevenue._sum.amountCents ?? 0
  });
}
