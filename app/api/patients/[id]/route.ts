import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const id = parseInt(params.id);
    
    if (isNaN(id)) {
      return NextResponse.json(
        { error: "ID inválido" },
        { status: 400 }
      );
    }

    const patient = await prisma.patient.findUnique({
      where: { id },
      include: {
        documents: {
          include: { parsedData: true },
          orderBy: { uploadedAt: "desc" },
        },
      },
    });

    if (!patient) {
      return NextResponse.json(
        { error: "Paciente não encontrado" },
        { status: 404 }
      );
    }

    return NextResponse.json(patient);
  } catch (error) {
    console.error("Error fetching patient:", error);
    return NextResponse.json(
      { error: "Erro ao buscar paciente" },
      { status: 500 }
    );
  }
}

export async function PATCH(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const id = parseInt(params.id);
    
    if (isNaN(id)) {
      return NextResponse.json(
        { error: "ID inválido" },
        { status: 400 }
      );
    }

    const body = await request.json();
    const { name, bed, admissionDate } = body;

    const patient = await prisma.patient.update({
      where: { id },
      data: {
        ...(name && { name }),
        ...(bed && { bed }),
        ...(admissionDate && { admissionDate: new Date(admissionDate) }),
      },
    });

    return NextResponse.json(patient);
  } catch (error: any) {
    console.error("Error updating patient:", error);
    if (error.code === "P2025") {
      return NextResponse.json(
        { error: "Paciente não encontrado" },
        { status: 404 }
      );
    }
    return NextResponse.json(
      { error: "Erro ao atualizar paciente" },
      { status: 500 }
    );
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const id = parseInt(params.id);
    
    if (isNaN(id)) {
      return NextResponse.json(
        { error: "ID inválido" },
        { status: 400 }
      );
    }

    await prisma.patient.delete({
      where: { id },
    });

    return NextResponse.json({ message: "Paciente removido com sucesso" });
  } catch (error: any) {
    console.error("Error deleting patient:", error);
    if (error.code === "P2025") {
      return NextResponse.json(
        { error: "Paciente não encontrado" },
        { status: 404 }
      );
    }
    return NextResponse.json(
      { error: "Erro ao remover paciente" },
      { status: 500 }
    );
  }
}
