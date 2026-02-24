import { prisma } from "@/lib/prisma";
import { verifyToken } from "@/lib/auth";
import { NextResponse } from "next/server";

export async function PUT(req: Request) {
    try {
        const authHeader = req.headers.get("authorization");

        if (!authHeader) {
        return NextResponse.json(
            { message: "Token missing" },
            { status: 401 }
        );
        }

        const token = authHeader.split(" ")[1];
        const user: any = verifyToken(token);

        if (!user) {
        return NextResponse.json(
            { message: "Invalid token" },
            { status: 401 }
        );
        }

        const body = await req.json();

        const ticket = await prisma.tickets.findUnique({
        where: { id: body.ticket_id },
        });

        if (!ticket) {
        return NextResponse.json(
            { message: "Ticket not found" },
            { status: 404 }
        );
        }

        await prisma.tickets.update({
        where: { id: body.ticket_id },
        data: {
            status: body.new_status,
        },
        });

        await prisma.ticket_status_logs.create({
        data: {
            ticket_id: body.ticket_id,
            old_status: ticket.status as any,
            new_status: body.new_status as any,
            changed_by: user.id,
        },
        });

        return NextResponse.json({
        message: "Status updated successfully",
        });

    } catch (error) {
        console.log(error);
        return NextResponse.json(
        { message: "Something went wrong" },
        { status: 500 }
        );
    }
}