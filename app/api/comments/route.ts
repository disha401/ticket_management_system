import { prisma } from "@/lib/prisma";
import { verifyToken } from "@/lib/auth";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const auth = req.headers.get("authorization");
  const token = auth?.split(" ")[1];
  const user: any = verifyToken(token!);

  if (!user)
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });

  const body = await req.json();

  const comment = await prisma.ticket_comments.create({
    data: {
      ticket_id: body.ticket_id,
      user_id: user.id,
      comment: body.comment,
    },
  });

  return NextResponse.json(comment);
}

export async function GET(req: Request) {
    const { searchParams } = new URL(req.url);
    const ticketId = Number(searchParams.get("ticket_id"));

    const comments = await prisma.ticket_comments.findMany({
        where: { ticket_id: ticketId },
    });

    return NextResponse.json(comments);
}