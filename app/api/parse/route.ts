import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { extractTextFromDocument } from "@/lib/ai/claude-client";
import fs from "fs";
import path from "path";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { documentId, shiftId } = body;

    if (!documentId) {
      return NextResponse.json(
        { error: "documentId é obrigatório" },
        { status: 400 }
      );
    }

    const document = await prisma.document.findUnique({
      where: { id: documentId },
      include: { parsedData: true, patient: true },
    });

    if (!document) {
      return NextResponse.json(
        { error: "Documento não encontrado" },
        { status: 404 }
      );
    }

    if (document.parsedData) {
      return NextResponse.json({
        success: true,
        data: document.parsedData.data,
        patientId: document.patientId,
        cached: true,
      });
    }

    const filePath = path.join(process.cwd(), "public", document.fileUrl);
    
    if (!fs.existsSync(filePath)) {
      return NextResponse.json(
        { error: "Arquivo não encontrado no disco" },
        { status: 404 }
      );
    }

    const fileBuffer = fs.readFileSync(filePath);
    const base64Content = fileBuffer.toString("base64");

    const extension = path.extname(document.fileName).toLowerCase();
    let mediaType = "application/pdf";
    if (extension === ".doc" || extension === ".docx") {
      mediaType = "application/vnd.openxmlformats-officedocument.wordprocessingml.document";
    }

    const documentType = document.type as "EVOLUTION" | "EXAMS" | "FLUID_BALANCE" | "PRESCRIPTION";
    const extractedData = await extractTextFromDocument(
      base64Content,
      documentType,
      mediaType
    );

    if (!extractedData) {
      return NextResponse.json(
        { error: "Não foi possível extrair dados do documento" },
        { status: 422 }
      );
    }

    let patientId = document.patientId;

    if (documentType === "EVOLUTION" && !patientId && extractedData.identificacao) {
      const patientName = extractedData.identificacao.nome_paciente || "Paciente Desconhecido";
      const bed = extractedData.identificacao.leito || "Sem Leito";
      
      const existingPatient = await prisma.patient.findFirst({
        where: {
          name: patientName,
          bed: bed,
        },
      });

      if (existingPatient) {
        patientId = existingPatient.id;
      } else {
        const newPatient = await prisma.patient.create({
          data: {
            name: patientName,
            bed: bed,
            admissionDate: new Date(),
          },
        });
        patientId = newPatient.id;
      }

      await prisma.document.update({
        where: { id: document.id },
        data: { 
          patientId: patientId,
          shiftId: shiftId || document.shiftId,
        },
      });
    }

    const parsedData = await prisma.parsedData.create({
      data: {
        documentId: document.id,
        data: extractedData,
      },
    });

    const patient = patientId ? await prisma.patient.findUnique({
      where: { id: patientId },
    }) : null;

    return NextResponse.json({
      success: true,
      data: parsedData.data,
      parsedDataId: parsedData.id,
      patientId: patientId,
      patient: patient,
    });
  } catch (error: any) {
    console.error("Error parsing document:", error);
    return NextResponse.json(
      { error: error.message || "Erro ao processar documento" },
      { status: 500 }
    );
  }
}
