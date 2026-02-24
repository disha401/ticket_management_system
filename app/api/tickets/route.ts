import { prisma } from "@/lib/prisma";
import { verifyToken } from "@/lib/auth";
import { NextResponse } from "next/server";

export async function GET(req: Request) {
    const auth = req.headers.get("authorization");
    const token = auth?.split(" ")[1];
    const user: any = verifyToken(token!);

    if (!user) return NextResponse.json({ message: "Unauthorized" }, { status: 401 });

    const tickets = await prisma.tickets.findMany();

    return NextResponse.json(tickets);
    }

    export async function POST(req: Request) {
    const auth = req.headers.get("authorization");
    const token = auth?.split(" ")[1];
    const user: any = verifyToken(token!);

    if (!user) return NextResponse.json({ message: "Unauthorized" }, { status: 401 });

    const body = await req.json();

    const ticket = await prisma.tickets.create({
        data: {
        title: body.title,
        description: body.description,
        priority: body.priority,
        created_by: user.id,
        },
    });

    return NextResponse.json(ticket);
}