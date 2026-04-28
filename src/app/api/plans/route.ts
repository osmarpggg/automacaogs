import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";
import { z } from "zod";

const planSchema = z.object({
  name: z.string(),
  priceCents: z.number().int().positive(),
  durationDays: z.number().int().positive(),
  screens: z.number().int().positive(),
  description: z.string().optional()
});

export async function GET() {
  const plans = await prisma.plan.findMany({ orderBy: { priceCents: "asc" } });
  return NextResponse.json(plans);
}

export async function POST(request: Request) {
  const payload = planSchema.parse(await request.json());
  const plan = await prisma.plan.create({ data: payload });
  return NextResponse.json(plan, { status: 201 });
}
