import { NextRequest, NextResponse } from "next/server";
import { anthropic } from "@/lib/anthropic";

interface EvolutionRequest {
  patientName: string;
  bed: string;
  diagnosis?: string;
  vitalSigns?: {
    temperature?: string;
    bloodPressure?: string;
    heartRate?: string;
    respiratoryRate?: string;
    oxygenSaturation?: string;
  };
  medications?: string[];
  procedures?: string[];
  observations?: string;
  previousEvolutions?: string;
}

export async function POST(request: NextRequest) {
  try {
    const body: EvolutionRequest = await request.json();
    const { patientName, bed, diagnosis, vitalSigns, medications, procedures, observations, previousEvolutions } = body;

    if (!patientName || !bed) {
      return NextResponse.json(
        { error: "Nome do paciente e leito são obrigatórios" },
        { status: 400 }
      );
    }

    const prompt = buildEvolutionPrompt({
      patientName,
      bed,
      diagnosis,
      vitalSigns,
      medications,
      procedures,
      observations,
      previousEvolutions,
    });

    const message = await anthropic.messages.create({
      model: "claude-sonnet-4-20250514",
      max_tokens: 2048,
      messages: [
        {
          role: "user",
          content: prompt,
        },
      ],
      system: `Você é um assistente médico especializado em UTI (Unidade de Terapia Intensiva) no Brasil. 
Sua função é auxiliar na elaboração de evoluções médicas seguindo o padrão SOAP (Subjetivo, Objetivo, Avaliação e Plano).
Sempre escreva em português brasileiro formal e técnico, utilizando a terminologia médica apropriada.
Seja preciso, objetivo e clinicamente relevante. Não invente informações que não foram fornecidas.
Mantenha o foco na segurança do paciente e nas boas práticas médicas.`,
    });

    const evolutionText = message.content[0].type === "text" 
      ? message.content[0].text 
      : "";

    return NextResponse.json({
      evolution: evolutionText,
      patientName,
      bed,
      generatedAt: new Date().toISOString(),
    });
  } catch (error: any) {
    console.error("Error generating evolution:", error);
    
    if (error.status === 401) {
      return NextResponse.json(
        { error: "Erro de autenticação com o serviço de IA" },
        { status: 401 }
      );
    }

    return NextResponse.json(
      { error: "Erro ao gerar evolução médica" },
      { status: 500 }
    );
  }
}

function buildEvolutionPrompt(data: EvolutionRequest): string {
  let prompt = `Gere uma evolução médica completa no formato SOAP para o seguinte paciente de UTI:

**Identificação:**
- Paciente: ${data.patientName}
- Leito: ${data.bed}
`;

  if (data.diagnosis) {
    prompt += `- Diagnóstico: ${data.diagnosis}\n`;
  }

  if (data.vitalSigns) {
    prompt += `\n**Sinais Vitais:**\n`;
    if (data.vitalSigns.temperature) prompt += `- Temperatura: ${data.vitalSigns.temperature}\n`;
    if (data.vitalSigns.bloodPressure) prompt += `- Pressão Arterial: ${data.vitalSigns.bloodPressure}\n`;
    if (data.vitalSigns.heartRate) prompt += `- Frequência Cardíaca: ${data.vitalSigns.heartRate}\n`;
    if (data.vitalSigns.respiratoryRate) prompt += `- Frequência Respiratória: ${data.vitalSigns.respiratoryRate}\n`;
    if (data.vitalSigns.oxygenSaturation) prompt += `- Saturação O2: ${data.vitalSigns.oxygenSaturation}\n`;
  }

  if (data.medications && data.medications.length > 0) {
    prompt += `\n**Medicações em Uso:**\n`;
    data.medications.forEach((med) => {
      prompt += `- ${med}\n`;
    });
  }

  if (data.procedures && data.procedures.length > 0) {
    prompt += `\n**Procedimentos Realizados:**\n`;
    data.procedures.forEach((proc) => {
      prompt += `- ${proc}\n`;
    });
  }

  if (data.observations) {
    prompt += `\n**Observações Clínicas:**\n${data.observations}\n`;
  }

  if (data.previousEvolutions) {
    prompt += `\n**Evolução Anterior (para contexto):**\n${data.previousEvolutions}\n`;
  }

  prompt += `
Por favor, elabore uma evolução médica completa seguindo o formato SOAP:
- **S (Subjetivo):** Queixas e sintomas relatados
- **O (Objetivo):** Dados objetivos, exame físico, sinais vitais
- **A (Avaliação):** Análise clínica e diagnósticos
- **P (Plano):** Conduta terapêutica e propedêutica

A evolução deve ser profissional, objetiva e seguir as normas de documentação médica brasileira.`;

  return prompt;
}
