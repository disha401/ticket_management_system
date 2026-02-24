import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";
import bcrypt from "bcrypt";

export async function POST(req: Request) {
    const body = await req.json();

    const hashedPassword = await bcrypt.hash(body.password, 10);

    const user = await prisma.users.create({
        data: {
        name: body.name,
        email: body.email,
        password: hashedPassword,
        role_id: body.role_id,
        },
    });

    return NextResponse.json(user);
}