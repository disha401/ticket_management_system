import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import jwt from "jsonwebtoken";

export function middleware(req: NextRequest) {
    const token = req.headers.get("authorization")?.split(" ")[1];

    if (!token) {
        return NextResponse.json(
        { message: "Unauthorized - No token" },
        { status: 401 }
        );
    }

    try {
        jwt.verify(token, process.env.JWT_SECRET as string);
        return NextResponse.next();
    } catch {
        return NextResponse.json(
        { message: "Invalid Token" },
        { status: 401 }
        );
    }
}

export const config = {
    matcher: [
        "/api/tickets/:path*",
        "/api/comments/:path*",
        "/api/users/:path*",
    ],
};