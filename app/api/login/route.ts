import { prisma } from "@/lib/prisma";
import { generateToken } from "@/lib/auth";
import { NextResponse } from "next/server";
import bcrypt from "bcrypt";

export async function POST(req: Request) {
    const body = await req.json();

    const user = await prisma.users.findUnique({
        where: { email: body.email },
    });

    if (!user) {
        return NextResponse.json({ message: "User not found" }, { status: 404 });
    }

    const isMatch = await bcrypt.compare(body.password, user.password);

    if (!isMatch) {
        return NextResponse.json({ message: "Invalid password" }, { status: 401 });
    }

    const token = generateToken(user);

    return NextResponse.json({ token });
}