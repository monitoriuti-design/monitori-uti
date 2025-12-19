import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const patients = await prisma.patient.findMany({
      orderBy: { createdAt: "desc" },
    });
    return NextResponse.json(patients);
  } catch (error) {
    console.error("Error fetching patients:", error);
    return NextResponse.json(
      { error: "Erro ao buscar pacientes" },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, bed, admissionDate } = body;

    if (!name || !bed) {
      return NextResponse.json(
        { error: "Nome e leito são obrigatórios" },
        { status: 400 }
      );
    }

    const patient = await prisma.patient.create({
      data: {
        name,
        bed,
        admissionDate: admissionDate ? new Date(admissionDate) : new Date(),
      },
    });

    return NextResponse.json(patient, { status: 201 });
  } catch (error) {
    console.error("Error creating patient:", error);
    return NextResponse.json(
      { error: "Erro ao cadastrar paciente" },
      { status: 500 }
    );
  }
}
