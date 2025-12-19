import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

export async function GET() {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.email) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const user = await prisma.user.findUnique({
      where: { email: session.user.email },
    });

    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    const activeShift = await prisma.shift.findFirst({
      where: {
        userId: user.id,
        status: "IN_PROGRESS",
      },
      orderBy: { startedAt: "desc" },
    });

    return NextResponse.json({ shift: activeShift });
  } catch (error) {
    console.error("Error fetching shift:", error);
    return NextResponse.json({ error: "Internal error" }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.email) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const user = await prisma.user.findUnique({
      where: { email: session.user.email },
    });

    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    const body = await request.json();
    const { entrySource } = body;

    await prisma.shift.updateMany({
      where: {
        userId: user.id,
        status: "IN_PROGRESS",
      },
      data: {
        status: "COMPLETED",
        endedAt: new Date(),
      },
    });

    const shift = await prisma.shift.create({
      data: {
        userId: user.id,
        entrySource: entrySource || null,
        status: "IN_PROGRESS",
      },
    });

    return NextResponse.json({ shift });
  } catch (error) {
    console.error("Error creating shift:", error);
    return NextResponse.json({ error: "Internal error" }, { status: 500 });
  }
}

export async function PATCH(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.email) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const user = await prisma.user.findUnique({
      where: { email: session.user.email },
    });

    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    const body = await request.json();
    const { shiftId, status } = body;

    const shift = await prisma.shift.update({
      where: { id: shiftId },
      data: {
        status,
        endedAt: status === "COMPLETED" ? new Date() : undefined,
      },
    });

    return NextResponse.json({ shift });
  } catch (error) {
    console.error("Error updating shift:", error);
    return NextResponse.json({ error: "Internal error" }, { status: 500 });
  }
}
