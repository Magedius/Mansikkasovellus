import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { announcementSchema } from "@/lib/validations";

export async function GET() {
  const session = await getServerSession(authOptions);

  if (!session) {
    return NextResponse.json(
      { error: { code: "UNAUTHORIZED", message: "Kirjaudu sisään" } },
      { status: 401 }
    );
  }

  const announcements = await prisma.announcement.findMany({
    orderBy: { createdAt: "desc" },
    include: {
      author: {
        select: { name: true },
      },
    },
  });

  return NextResponse.json({ data: announcements });
}

export async function POST(request: Request) {
  const session = await getServerSession(authOptions);

  if (!session) {
    return NextResponse.json(
      { error: { code: "UNAUTHORIZED", message: "Kirjaudu sisään" } },
      { status: 401 }
    );
  }

  if (session.user.role !== "STAFF") {
    return NextResponse.json(
      { error: { code: "FORBIDDEN", message: "Vain henkilökunta voi luoda tiedotteita" } },
      { status: 403 }
    );
  }

  try {
    const body = await request.json();
    const parsed = announcementSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: { code: "VALIDATION_ERROR", message: parsed.error.issues[0].message } },
        { status: 400 }
      );
    }

    const announcement = await prisma.announcement.create({
      data: {
        title: parsed.data.title,
        content: parsed.data.content,
        emoji: parsed.data.emoji || "🍓",
        authorId: session.user.id,
      },
      include: {
        author: {
          select: { name: true },
        },
      },
    });

    return NextResponse.json({ data: announcement }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: { code: "SERVER_ERROR", message: "Palvelinvirhe" } },
      { status: 500 }
    );
  }
}
