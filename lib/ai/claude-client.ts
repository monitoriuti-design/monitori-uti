import { anthropic } from "@/lib/anthropic";

const EVOLUTION_EXTRACTION_PROMPT = `Você é um especialista em extração de dados de evoluções médicas de UTI brasileira.

IMPORTANTE: Você deve extrair TANTO os dados estruturados QUANTO o texto narrativo INTEGRAL de cada seção do documento.

ESTRUTURA DE EXTRAÇÃO - Retorne JSON com estes campos:

{
  "identificacao": {
    "nome_paciente": "string ou null",
    "leito": "string ou null",
    "data_evolucao": "DD/MM/YYYY",
    "dias_internacao": "number ou null",
    "idade": "number ou null",
    "sexo": "string ou null",
    "registro": "string ou null",
    "diagnostico_principal": "string ou null"
  },
  "historico_admissao": "COPIE AQUI O TEXTO INTEGRAL da história de admissão/motivo da internação exatamente como está no documento",
  "lista_problemas": [
    {"numero": "P1", "descricao": "PROBLEMA", "detalhes": "string ou null", "priority": "high/medium/low"}
  ],
  "neuro": {
    "sedacao": "nome do sedativo ou null",
    "rass": "number ou null",
    "glasgow": "number ou null",
    "glasgow_detalhado": "ECG X (AOX RVX RMX) ou null",
    "pupilas": "string ou null",
    "deficit_focal": "string ou null",
    "convulsoes": "boolean",
    "analgesia": "string ou null"
  },
  "neuro_narrativa": "COPIE AQUI O TEXTO INTEGRAL da seção neurológica exatamente como está no documento",
  "acv": {
    "estabilidade": "estável/instável/compensado",
    "dva_nome": "noradrenalina/dobutamina/etc ou null",
    "dva_dose": "X mcg/kg/min ou null",
    "pa": "XXXxXX mmHg ou null",
    "pam": "XX mmHg ou null",
    "fc": "XX bpm ou null",
    "ritmo": "sinusal/FA/etc",
    "ausculta": "BRNF 2T SS ou null",
    "sangramento": "string ou null"
  },
  "acv_narrativa": "COPIE AQUI O TEXTO INTEGRAL da seção cardiovascular exatamente como está no documento",
  "ar": {
    "via_aerea": "VE/TOT/TQT",
    "modo_vm": "PSV/PCV/VCV ou null",
    "parametros_vm": "PSV X/Y, FiO2 X%, PEEP X",
    "fio2": "XX% ou null",
    "saturacao": "XX% ou null",
    "ausculta": "MVBD sem RA",
    "secrecao": "string ou null"
  },
  "ar_narrativa": "COPIE AQUI O TEXTO INTEGRAL da seção respiratória exatamente como está no documento",
  "infecto": {
    "temperatura": "afebril/subfebril/febril",
    "temp_max": "XX.X°C ou null",
    "atb_em_uso": ["nome ATB"],
    "atb_dias": {"meropenem": "DX"},
    "foco": "pulmonar/urinário/abdominal/null",
    "pcr": "XX ou null",
    "leucocitos": "XXXX ou null",
    "culturas": "string ou null"
  },
  "infecto_narrativa": "COPIE AQUI O TEXTO INTEGRAL da seção infectologia exatamente como está no documento",
  "tgi": {
    "dieta_via": "SNE/SOE/oral/zero",
    "dieta_aceitacao": "boa/regular/ruim/null",
    "glicemia": "controlada/escapes/hiperglicemia",
    "abdome": "flácido/globoso/distendido",
    "rha": "presente/ausente/diminuído",
    "dejecoes": "presente/ausente"
  },
  "tgi_narrativa": "COPIE AQUI O TEXTO INTEGRAL da seção gastrointestinal exatamente como está no documento",
  "tgu": {
    "diurese_via": "SVD/espontânea",
    "diurese_volume": "XXXml/24h ou null",
    "creatinina": "X.X ou null",
    "ureia": "XX ou null",
    "potassio": "X.X ou null",
    "sodio": "XXX ou null",
    "balanco_hidrico": "+/-XXXml ou null",
    "ira_kdigo": "null/1/2/3"
  },
  "tgu_narrativa": "COPIE AQUI O TEXTO INTEGRAL da seção renal/geniturinária exatamente como está no documento",
  "ext": {
    "perfusao": "boa/regular/ruim",
    "temperatura_ext": "quentes/frias",
    "edema": "sem edemas/X+/4+ MMII",
    "tec": "<3s/>3s",
    "panturrilhas": "livres/empastadas"
  },
  "dispositivos": ["CVC", "PAMi", "SVD", "TOT", "SNE"],
  "profilaxias": {
    "tev": "enoxaparina/heparina/suspensa/null",
    "ulcera": "omeprazol/ranitidina/null",
    "lamg": "string ou null"
  },
  "laboratorio": [
    {
      "data": "DD/MM",
      "hb": "X.X",
      "ht": "XX.X",
      "leucocitos": "XXXX",
      "plaquetas": "XXXXX",
      "creatinina": "X.X",
      "ureia": "XX",
      "sodio": "XXX",
      "potassio": "X.X",
      "pcr": "XX"
    }
  ],
  "laboratorio_condensado": [
    {"date": "DD/MM/YYYY", "results": "HB X HT X LEUCO X PLQ X MIL CR X UR X K X NA X - formato condensado de uma linha"}
  ],
  "antimicrobianos": [
    {"nome": "string", "dose": "string", "via": "EV/VO/SNE", "frequencia": "string", "dia": "DX"}
  ],
  "medicacoes_continuas": [
    {"nome": "string", "dose": "string", "via": "EV/VO/SNE", "frequencia": "string"}
  ],
  "intercorrencias": [
    {"data_hora": "DD/MM HHh", "descricao": "string", "conduta": "string"}
  ],
  "alertas": [
    {"tipo": "HIPERCALEMIA/IRA/FEBRE/etc", "valor": "string", "mensagem": "string"}
  ],
  "responsaveis": {
    "medico": "Nome do médico (CRM XXXXX) ou null",
    "enfermeiro": "Nome do enfermeiro (COREN XXXXX) ou null"
  }
}

ABREVIAÇÕES COMUNS:
- NEURO: RASS, ECG, Glasgow, PIFR (pupilas isocóricas fotorreagentes), MOE
- ACV: DVA, PAM, BRNF (bulhas rítmicas normofonéticas), SS (sem sopros)
- AR: VM (ventilação mecânica), TOT, TQT, VE (ventilação espontânea), AA (ar ambiente), MVBD (murmúrio vesicular bem distribuído), RA (ruídos adventícios)
- INFECTO: ATB, DI (data início), PCR, HMC, ST (secreção traqueal)
- RENAL: SVD, BH (balanço hídrico), IRA, KDIGO

REGRAS:
1. Extraia APENAS o que está escrito no documento
2. Use null para campos não encontrados
3. Mantenha valores numéricos como números
4. Identifique alertas críticos (K>6, Cr>2, T>38.5, etc)
5. Para campos *_narrativa: COPIE O TEXTO EXATAMENTE como aparece no documento, sem modificar
6. Para laboratorio_condensado: formate os exames em uma única linha no padrão "HB X HT X LEUCO X..."

Retorne APENAS o JSON válido, sem texto adicional.`;

const EXAMS_EXTRACTION_PROMPT = `Extraia os exames laboratoriais deste documento.

Retorne JSON com estrutura:
{
  "data_coleta": "DD/MM/YYYY HHh ou null",
  "hemograma": {
    "hemoglobina": "X.X g/dL",
    "hematocrito": "XX.X %",
    "leucocitos": "XXXX /mm³",
    "bastoes": "X %",
    "segmentados": "XX %",
    "plaquetas": "XXXXXX /mm³"
  },
  "funcao_renal": {
    "ureia": "XX mg/dL",
    "creatinina": "X.X mg/dL",
    "tfg": "XX mL/min (se disponível)"
  },
  "eletrolitos": {
    "sodio": "XXX mEq/L",
    "potassio": "X.X mEq/L",
    "magnesio": "X.X mg/dL",
    "calcio": "X.X mg/dL",
    "fosforo": "X.X mg/dL"
  },
  "gasometria": {
    "ph": "X.XX",
    "pco2": "XX mmHg",
    "po2": "XX mmHg",
    "hco3": "XX mEq/L",
    "be": "X.X",
    "sato2": "XX %",
    "lactato": "X.X mmol/L"
  },
  "hepatico": {
    "tgo": "XX U/L",
    "tgp": "XX U/L",
    "bilirrubina_total": "X.X mg/dL",
    "bilirrubina_direta": "X.X mg/dL"
  },
  "inflamatorio": {
    "pcr": "XX mg/L",
    "procalcitonina": "X.XX ng/mL"
  },
  "coagulacao": {
    "tap": "XX %",
    "inr": "X.X",
    "ttpa": "XX segundos"
  },
  "alertas": [
    {"exame": "string", "valor": "string", "alerta": "CRÍTICO/ALTO/BAIXO"}
  ]
}

Retorne APENAS JSON válido.`;

const FLUID_BALANCE_PROMPT = `Extraia o balanço hídrico deste documento.

Retorne JSON com estrutura:
{
  "data": "DD/MM/YYYY",
  "periodo": "24h ou especificar",
  "entradas": {
    "total": "XXXXml",
    "detalhes": {
      "soro_cristaloide": "XXXXml",
      "soro_coloide": "XXXml",
      "dieta": "XXXml",
      "medicacoes": "XXXml",
      "hemoderivados": "XXXml",
      "outros": "XXXml"
    }
  },
  "saidas": {
    "total": "XXXXml",
    "detalhes": {
      "diurese": "XXXXml",
      "drenos": [
        {"local": "string", "volume": "XXXml", "aspecto": "string"}
      ],
      "sng": "XXXml",
      "fezes": "XXXml",
      "perdas_insenssiveis": "XXXml",
      "outros": "XXXml"
    }
  },
  "balanco": "+/-XXXXml",
  "balanco_acumulado": "+/-XXXXml (se disponível)"
}

Retorne APENAS JSON válido.`;

const PRESCRIPTION_PROMPT = `Extraia a prescrição médica deste documento.

Retorne JSON com estrutura:
{
  "data": "DD/MM/YYYY",
  "dieta": {
    "tipo": "enteral/oral/parenteral/zero",
    "via": "SNE/SOE/GTT/oral",
    "volume": "XXXml",
    "velocidade": "XXml/h",
    "observacoes": "string"
  },
  "hidratacao": {
    "tipo": "SF 0.9%/SRL/SG 5%",
    "volume": "XXXml",
    "velocidade": "XXml/h"
  },
  "medicacoes": [
    {
      "nome": "string",
      "dose": "XXmg/ml/mcg",
      "via": "EV/VO/SNE/SC/IM",
      "frequencia": "Xh/Xh ou ACM",
      "horarios": ["08h", "14h", "20h"],
      "observacoes": "string"
    }
  ],
  "drogas_vasoativas": [
    {
      "nome": "noradrenalina/dobutamina/etc",
      "concentracao": "Xmg/Xml",
      "dose_atual": "Xmcg/kg/min"
    }
  ],
  "sedacao_analgesia": [
    {
      "nome": "propofol/midazolam/fentanil",
      "concentracao": "string",
      "dose_atual": "string"
    }
  ],
  "ventilacao": {
    "modo": "PSV/PCV/VCV",
    "parametros": {
      "fio2": "XX%",
      "peep": "X cmH2O",
      "pressao_suporte": "X cmH2O",
      "volume_corrente": "XXXml"
    }
  },
  "dispositivos": ["CVC", "PAMi", "SVD", "SNE", "TOT/TQT"],
  "cuidados": [
    "Cabeceira elevada 30°",
    "Mudança de decúbito 2/2h",
    "Higiene oral 6/6h"
  ],
  "profilaxias": {
    "tev": {"medicacao": "string", "dose": "string"},
    "ulcera_estresse": {"medicacao": "string", "dose": "string"}
  },
  "exames_solicitados": [
    {"exame": "string", "frequencia": "diário/semanal/etc"}
  ]
}

Retorne APENAS JSON válido.`;

export async function extractTextFromDocument(
  base64Content: string,
  documentType: "EVOLUTION" | "EXAMS" | "FLUID_BALANCE" | "PRESCRIPTION",
  mediaType: string = "application/pdf"
) {
  const prompts = {
    EVOLUTION: EVOLUTION_EXTRACTION_PROMPT,
    EXAMS: EXAMS_EXTRACTION_PROMPT,
    FLUID_BALANCE: FLUID_BALANCE_PROMPT,
    PRESCRIPTION: PRESCRIPTION_PROMPT,
  };

  const response = await anthropic.messages.create({
    model: "claude-sonnet-4-5",
    max_tokens: 4000,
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

export async function generateEvolution(
  extractedData: Record<string, any>,
  previousEvolution?: string
): Promise<string | null> {
  const systemPrompt = `Você é um médico intensivista brasileiro experiente.
Gere uma evolução médica de UTI seguindo RIGOROSAMENTE este formato:

ESTRUTURA OBRIGATÓRIA:
1. IDENTIFICAÇÃO: Nome, leito, data, dias de internação
2. LISTA DE PROBLEMAS: P1, P2, P3... (numerados)
3. HISTÓRIA DA ADMISSÃO: Breve resumo
4. SISTEMAS:
   - NEURO: Sedação, consciência, pupilas, déficits
   - ACV: Estabilidade, DVA, PA, FC, ritmo
   - AR: Via aérea, VM, parâmetros, ausculta
   - INFECTO: Temperatura, ATB, PCR, culturas
   - TGI: Dieta, glicemia, abdome
   - TGU: Diurese, função renal, eletrólitos
   - EXT: Perfusão, edema, panturrilhas
5. DISPOSITIVOS
6. PROFILAXIAS
7. LABORATÓRIO (com datas)
8. CONDUTA/PLANO

REGRAS:
- Use APENAS dados fornecidos, NUNCA invente
- Seja objetivo e técnico
- Use abreviações médicas brasileiras
- Descreva tendências temporais (valor anterior → atual)
- Destaque alertas críticos
- Mantenha coerência clínica entre sistemas`;

  const userPrompt = `Com base nos dados extraídos abaixo, gere uma evolução médica completa:

DADOS EXTRAÍDOS:
${JSON.stringify(extractedData, null, 2)}

${previousEvolution ? `\nEVOLUÇÃO ANTERIOR (para comparação de tendências):\n${previousEvolution}` : ''}

Gere a evolução no formato padrão de UTI brasileira.`;

  try {
    const response = await anthropic.messages.create({
      model: "claude-sonnet-4-5",
      max_tokens: 4000,
      messages: [
        { role: "user", content: systemPrompt + "\n\n" + userPrompt }
      ],
    });

    const textContent = response.content.find((c) => c.type === "text");
    if (!textContent || textContent.type !== "text") {
      return null;
    }

    return textContent.text;
  } catch (err) {
    console.error("Failed to generate evolution:", err);
    return null;
  }
}
