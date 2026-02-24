import { prisma } from "@/lib/prisma";
import { verifyToken } from "@/lib/auth";
import { NextResponse } from "next/server";

export async function PUT(req: Request) {
    const auth = req.headers.get("authorization");
    const token = auth?.split(" ")[1];
    const user: any = verifyToken(token!);

    if (!user || user.role_id !== 1)
        return NextResponse.json({ message: "Only Manager allowed" }, { status: 403 });

    const body = await req.json();

    const ticket = await prisma.tickets.update({
        where: { id: body.ticket_id },
        data: { assigned_to: body.support_id },
    });

    return NextResponse.json(ticket);
}