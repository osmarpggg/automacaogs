import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";
import { z } from "zod";

const customerSchema = z.object({
  fullName: z.string().min(3),
  whatsapp: z.string().min(10),
  email: z.string().email().optional(),
  cpf: z.string().optional(),
  notes: z.string().optional()
});

export async function GET() {
  const customers = await prisma.customer.findMany({
    include: { subscriptions: { orderBy: { expiresAt: "desc" }, take: 1 } },
    orderBy: { createdAt: "desc" }
  });
  return NextResponse.json(customers);
}

export async function POST(request: Request) {
  const payload = customerSchema.parse(await request.json());
  const customer = await prisma.customer.create({ data: payload });
  return NextResponse.json(customer, { status: 201 });
}
