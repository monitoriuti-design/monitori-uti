import { anthropic } from "@/lib/anthropic";

export async function extractTextFromDocument(
  base64Content: string,
  documentType: "EVOLUTION" | "EXAMS" | "FLUID_BALANCE" | "PRESCRIPTION",
  mediaType: string = "application/pdf"
) {
  const prompts = {
    EVOLUTION: `Extraia desta evolução médica:
- Data/hora
- Sinais vitais (FC, PA, Tax, SatO2)
- Nível de consciência (Glasgow)
- Ventilação (modo, parâmetros)
- Drogas vasoativas
- Principais problemas listados

Retorne APENAS JSON válido.`,

    EXAMS: `Extraia destes exames:
- Data da coleta
- Hemograma (Hb, Ht, Leucócitos, Plaquetas)
- Função renal (Ureia, Creatinina)
- Eletrólitos (Na, K, Mg)
- Gasometria (se houver)

Retorne APENAS JSON válido.`,

    FLUID_BALANCE: `Extraia do balanço hídrico:
- Data
- Entradas (soro, dieta, medicações) com volumes
- Saídas (diurese, drenos) com volumes
- Balanço total (entrada - saída)

Retorne APENAS JSON válido.`,

    PRESCRIPTION: `Extraia da prescrição:
- Medicações (nome, dose, via, horário)
- Dieta (tipo, via)
- Dispositivos em uso (VM, DVA, SVD, etc)

Retorne APENAS JSON válido.`,
  };

  const response = await anthropic.messages.create({
    model: "claude-3-5-sonnet-20241022",
    max_tokens: 2000,
    messages: [
      {
        role: "user",
        content: [
          {
            type: "document",
            source: {
              type: "base64",
              media_type: mediaType as "application/pdf",
              data: base64Content,
            },
          },
          {
            type: "text",
            text: prompts[documentType],
          },
        ],
      },
    ],
  });

  const textContent = response.content.find((c) => c.type === "text");
  if (!textContent || textContent.type !== "text") {
    return null;
  }

  const text = textContent.text;
  const jsonMatch = text.match(/\{[\s\S]*\}/);
  
  if (!jsonMatch) {
    console.error("No JSON found in Claude response:", text);
    return null;
  }

  try {
    return JSON.parse(jsonMatch[0]);
  } catch (err) {
    console.error("Failed to parse JSON from Claude:", jsonMatch[0], err);
    return null;
  }
}
