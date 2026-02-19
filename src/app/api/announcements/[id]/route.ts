import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { announcementSchema } from "@/lib/validations";

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await getServerSession(authOptions);

  if (!session || session.user.role !== "STAFF") {
    return NextResponse.json(
      { error: { code: "FORBIDDEN", message: "Ei oikeuksia" } },
      { status: 403 }
    );
  }

  try {
    const { id } = await params;
    const body = await request.json();
    const parsed = announcementSchema.partial().safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: { code: "VALIDATION_ERROR", message: parsed.error.issues[0].message } },
        { status: 400 }
      );
    }

    const announcement = await prisma.announcement.update({
      where: { id },
      data: parsed.data,
      include: {
        author: {
          select: { name: true },
        },
      },
    });

    return NextResponse.json({ data: announcement });
  } catch {
    return NextResponse.json(
      { error: { code: "NOT_FOUND", message: "Tiedotetta ei löytynyt" } },
      { status: 404 }
    );
  }
}

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await getServerSession(authOptions);

  if (!session || session.user.role !== "STAFF") {
    return NextResponse.json(
      { error: { code: "FORBIDDEN", message: "Ei oikeuksia" } },
      { status: 403 }
    );
  }

  try {
    const { id } = await params;
    await prisma.announcement.delete({
      where: { id },
    });

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json(
      { error: { code: "NOT_FOUND", message: "Tiedotetta ei löytynyt" } },
      { status: 404 }
    );
  }
}
