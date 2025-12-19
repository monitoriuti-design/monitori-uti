import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { writeFile, mkdir } from "fs/promises";
import path from "path";

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const file = formData.get("file") as File | null;
    const patientId = formData.get("patientId") as string | null;
    const shiftId = formData.get("shiftId") as string | null;
    const type = formData.get("type") as string || "EVOLUTION";

    if (!file) {
      return NextResponse.json(
        { error: "Arquivo não enviado" },
        { status: 400 }
      );
    }

    const validTypes = ["EVOLUTION", "EXAMS", "FLUID_BALANCE", "PRESCRIPTION"];
    if (!validTypes.includes(type)) {
      return NextResponse.json(
        { error: "Tipo de documento inválido" },
        { status: 400 }
      );
    }

    let parsedPatientId: number | null = null;
    if (patientId) {
      const patient = await prisma.patient.findUnique({
        where: { id: parseInt(patientId) },
      });
      if (!patient) {
        return NextResponse.json(
          { error: "Paciente não encontrado" },
          { status: 404 }
        );
      }
      parsedPatientId = patient.id;
    }

    const uploadSubDir = patientId || shiftId || "general";
    const uploadDir = path.join(process.cwd(), "public", "uploads", uploadSubDir);
    await mkdir(uploadDir, { recursive: true });

    const timestamp = Date.now();
    const safeFileName = file.name.replace(/[^a-zA-Z0-9.-]/g, "_");
    const fileName = `${timestamp}_${safeFileName}`;
    const filePath = path.join(uploadDir, fileName);

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);
    await writeFile(filePath, buffer);

    const fileUrl = `/uploads/${uploadSubDir}/${fileName}`;

    const document = await prisma.document.create({
      data: {
        patientId: parsedPatientId,
        shiftId: shiftId || null,
        type,
        fileName: file.name,
        fileUrl,
      },
    });

    return NextResponse.json({
      success: true,
      documentId: document.id,
      fileName: document.fileName,
      fileUrl: document.fileUrl,
    });
  } catch (error) {
    console.error("Error uploading file:", error);
    return NextResponse.json(
      { error: "Erro ao fazer upload do arquivo" },
      { status: 500 }
    );
  }
}
