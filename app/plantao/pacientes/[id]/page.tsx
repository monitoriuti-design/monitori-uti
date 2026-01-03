"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  ArrowLeft,
  Activity,
  Brain,
  HeartPulse,
  Thermometer,
  User,
  AlertCircle,
  FileText,
  Pill,
  Syringe,
  FlaskConical,
  Users,
  Loader2,
  AlertTriangle,
} from "lucide-react";
import { LinearSection } from "@/components/evolution/LinearSection";
import { LinearEvolutionSection } from "@/components/evolution/LinearEvolutionSection";
import { LabResultsHighlighter } from "@/components/evolution/LabResultsHighlighter";
import { EvolutionToggle } from "@/components/evolution/EvolutionToggle";
import { NarrativeEvolutionSection } from "@/components/evolution/NarrativeEvolutionSection";

interface PatientData {
  id: number;
  name: string;
  bed: string;
  admissionDate: string;
  documents: Array<{
    id: string;
    type: string;
    fileName: string;
    uploadedAt: string;
    parsedData?: {
      data: Record<string, any>;
    };
  }>;
}

interface EvolutionData {
  identificacao?: {
    nome_paciente?: string;
    leito?: string;
    data_evolucao?: string;
    dias_internacao?: number;
    idade?: number;
    sexo?: string;
    registro?: string;
    diagnostico_principal?: string;
  };
  historico_admissao?: string;
  lista_problemas?: Array<{ numero?: string; descricao: string; detalhes?: string; priority?: "high" | "medium" | "low" }>;
  neuro?: Record<string, any>;
  neuro_narrativa?: string;
  acv?: Record<string, any>;
  acv_narrativa?: string;
  ar?: Record<string, any>;
  ar_narrativa?: string;
  infecto?: Record<string, any>;
  infecto_narrativa?: string;
  tgi?: Record<string, any>;
  tgi_narrativa?: string;
  tgu?: Record<string, any>;
  tgu_narrativa?: string;
  ext?: Record<string, any>;
  dispositivos?: string[];
  profilaxias?: Record<string, any>;
  laboratorio?: Array<Record<string, any>>;
  laboratorio_condensado?: Array<{ date: string; results: string }>;
  medicacoes_continuas?: Array<Record<string, any>>;
  antimicrobianos?: Array<Record<string, any>>;
  intercorrencias?: Array<Record<string, any>>;
  alertas?: Array<{ tipo: string; valor: string; mensagem: string }>;
  responsaveis?: { medico?: string; enfermeiro?: string };
}

function convertToItems(data: Record<string, any> | null): Array<{ label: string; value: string }> {
  if (!data) return [];
  return Object.entries(data)
    .filter(([_, value]) => value !== null && value !== undefined && value !== "")
    .map(([key, value]) => ({
      label: key.replace(/_/g, " ").replace(/\b\w/g, l => l.toUpperCase()),
      value: typeof value === "boolean" ? (value ? "Sim" : "Nao") : String(value),
    }));
}

function generateNarrative(items: Array<{ label: string; value: string }>): string {
  if (items.length === 0) return "";
  return items.map(item => `${item.label}: ${item.value}`).join(". ") + ".";
}

const priorityConfig = {
  high: { label: "Alta", className: "bg-red-100 text-red-800 border-red-200 dark:bg-red-900/30 dark:text-red-400 dark:border-red-800" },
  medium: { label: "Media", className: "bg-yellow-100 text-yellow-800 border-yellow-200 dark:bg-yellow-900/30 dark:text-yellow-400 dark:border-yellow-800" },
  low: { label: "Baixa", className: "bg-green-100 text-green-800 border-green-200 dark:bg-green-900/30 dark:text-green-400 dark:border-green-800" },
};

export default function PatientEvolutionPage() {
  const params = useParams();
  const router = useRouter();
  const [patient, setPatient] = useState<PatientData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showNarrative, setShowNarrative] = useState(false);

  const patientId = params.id as string;

  useEffect(() => {
    async function fetchPatient() {
      try {
        const response = await fetch(`/api/patients/${patientId}`);
        if (!response.ok) {
          throw new Error("Paciente nao encontrado");
        }
        const data = await response.json();
        setPatient(data);
      } catch (err: any) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    if (patientId) {
      fetchPatient();
    }
  }, [patientId]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center">
          <Loader2 className="h-8 w-8 animate-spin text-primary mx-auto mb-4" />
          <p className="text-muted-foreground">Carregando dados do paciente...</p>
        </div>
      </div>
    );
  }

  if (error || !patient) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="bg-card rounded-lg border p-6 max-w-md text-center">
          <AlertTriangle className="h-12 w-12 text-destructive mx-auto mb-4" />
          <p className="text-lg font-medium mb-2">Erro</p>
          <p className="text-muted-foreground mb-4">{error || "Paciente nao encontrado"}</p>
          <Button onClick={() => router.back()} data-testid="button-back">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Voltar
          </Button>
        </div>
      </div>
    );
  }

  const latestEvolution = patient.documents.find(d => d.parsedData);
  const evolutionData: EvolutionData | null = latestEvolution?.parsedData?.data as EvolutionData || null;

  const patientInfo = {
    name: evolutionData?.identificacao?.nome_paciente || patient.name,
    bed: evolutionData?.identificacao?.leito || patient.bed,
    age: evolutionData?.identificacao?.idade,
    gender: evolutionData?.identificacao?.sexo,
    record: evolutionData?.identificacao?.registro,
    admissionDate: evolutionData?.identificacao?.data_evolucao || new Date(patient.admissionDate).toLocaleDateString("pt-BR"),
    diagnosis: evolutionData?.identificacao?.diagnostico_principal,
  };

  const neuroItems = convertToItems(evolutionData?.neuro);
  const acvItems = convertToItems(evolutionData?.acv);
  const arItems = convertToItems(evolutionData?.ar);
  const tguItems = convertToItems(evolutionData?.tgu);
  const tgiItems = convertToItems(evolutionData?.tgi);
  const infectoItems = convertToItems(evolutionData?.infecto);

  const labCondensed = evolutionData?.laboratorio_condensado || [];
  const problems = evolutionData?.lista_problemas || [];
  const antibiotics = evolutionData?.antimicrobianos || [];
  const regularMeds = evolutionData?.medicacoes_continuas || [];

  return (
    <div className="min-h-screen bg-background">
      <header className="bg-card border-b shadow-sm sticky top-0 z-50">
        <div className="max-w-5xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between gap-4 flex-wrap">
            <div className="flex items-center gap-3">
              <Button variant="ghost" size="icon" onClick={() => router.back()} data-testid="button-back-header">
                <ArrowLeft className="h-5 w-5" />
              </Button>
              <div className="w-10 h-10 bg-gradient-to-br from-primary to-primary/70 rounded-lg flex items-center justify-center">
                <Activity className="w-6 h-6 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-xl font-bold">Monitori</h1>
                <p className="text-xs text-muted-foreground">Assistente Pessoal de UTI</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-sm text-muted-foreground">
                {new Date().toLocaleDateString("pt-BR", { day: "2-digit", month: "long", year: "numeric" })}
              </span>
              <div className="w-8 h-8 bg-muted rounded-full flex items-center justify-center">
                <User className="w-4 h-4 text-muted-foreground" />
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-6 py-8">
        {!evolutionData ? (
          <div className="bg-card rounded-lg border p-6 text-center">
            <FileText className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <p className="text-lg font-medium mb-2">Sem evolucoes</p>
            <p className="text-muted-foreground">
              Nenhuma evolucao foi registrada para este paciente.
            </p>
          </div>
        ) : (
          <>
            <section className="bg-card rounded-lg border p-6 mb-6">
              <h2 className="text-lg font-semibold mb-4 pb-3 border-b">IDENTIFICACAO</h2>
              <div className="space-y-2 text-sm">
                <p><span className="font-medium">Nome:</span> {patientInfo.name}</p>
                {patientInfo.age && patientInfo.gender && (
                  <p><span className="font-medium">Idade:</span> {patientInfo.age} anos - <span className="font-medium">Sexo:</span> {patientInfo.gender}</p>
                )}
                <p><span className="font-medium">Leito:</span> {patientInfo.bed} {patientInfo.record && <>- <span className="font-medium">Registro:</span> {patientInfo.record}</>}</p>
                <p><span className="font-medium">Data de Admissao:</span> {patientInfo.admissionDate}</p>
                {patientInfo.diagnosis && <p><span className="font-medium">Diagnostico:</span> {patientInfo.diagnosis}</p>}
              </div>
            </section>

            {problems.length > 0 && (
              <LinearSection title="LISTA DE PROBLEMAS" icon={AlertCircle}>
                <div className="space-y-2">
                  {problems.map((problem, index) => (
                    <div key={index} className="flex items-start gap-3 text-sm">
                      <span className="font-medium text-muted-foreground flex-shrink-0">{problem.numero || (index + 1)}.</span>
                      <p className="flex-1">{problem.descricao}</p>
                      {problem.priority && (
                        <Badge variant="outline" className={priorityConfig[problem.priority].className}>
                          {priorityConfig[problem.priority].label}
                        </Badge>
                      )}
                    </div>
                  ))}
                </div>
              </LinearSection>
            )}

            {evolutionData.historico_admissao && (
              <LinearSection title="HISTORIA DA ADMISSAO" icon={FileText}>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {evolutionData.historico_admissao}
                </p>
              </LinearSection>
            )}

            <LinearSection title="EVOLUCAO" icon={Activity}>
              <div className="flex justify-end mb-4">
                <EvolutionToggle
                  mode={showNarrative ? "narrative" : "list"}
                  onToggle={(mode) => setShowNarrative(mode === "narrative")}
                />
              </div>

              {showNarrative ? (
                <>
                  {(evolutionData.neuro_narrativa || neuroItems.length > 0) && (
                    <NarrativeEvolutionSection 
                      title="NEUROLOGICO" 
                      icon={Brain} 
                      narrative={evolutionData.neuro_narrativa || generateNarrative(neuroItems)} 
                    />
                  )}
                  {(evolutionData.acv_narrativa || acvItems.length > 0) && (
                    <NarrativeEvolutionSection 
                      title="CARDIOVASCULAR" 
                      icon={HeartPulse} 
                      narrative={evolutionData.acv_narrativa || generateNarrative(acvItems)} 
                    />
                  )}
                  {(evolutionData.ar_narrativa || arItems.length > 0) && (
                    <NarrativeEvolutionSection 
                      title="RESPIRATORIO" 
                      icon={Activity} 
                      narrative={evolutionData.ar_narrativa || generateNarrative(arItems)} 
                    />
                  )}
                  {(evolutionData.tgu_narrativa || tguItems.length > 0) && (
                    <NarrativeEvolutionSection 
                      title="RENAL" 
                      icon={Thermometer} 
                      narrative={evolutionData.tgu_narrativa || generateNarrative(tguItems)} 
                    />
                  )}
                  {(evolutionData.tgi_narrativa || tgiItems.length > 0) && (
                    <NarrativeEvolutionSection 
                      title="GASTROINTESTINAL" 
                      icon={Activity} 
                      narrative={evolutionData.tgi_narrativa || generateNarrative(tgiItems)} 
                    />
                  )}
                  {(evolutionData.infecto_narrativa || infectoItems.length > 0) && (
                    <NarrativeEvolutionSection 
                      title="INFECTOLOGIA" 
                      icon={Thermometer} 
                      narrative={evolutionData.infecto_narrativa || generateNarrative(infectoItems)} 
                    />
                  )}
                  {neuroItems.length === 0 && acvItems.length === 0 && arItems.length === 0 && 
                   tguItems.length === 0 && tgiItems.length === 0 && infectoItems.length === 0 && (
                    <p className="text-sm text-muted-foreground text-center py-4">
                      Nenhum dado de evolucao disponivel.
                    </p>
                  )}
                </>
              ) : (
                <>
                  {neuroItems.length > 0 && (
                    <LinearEvolutionSection title="NEUROLOGICO" icon={Brain} items={neuroItems} />
                  )}
                  {acvItems.length > 0 && (
                    <LinearEvolutionSection title="CARDIOVASCULAR" icon={HeartPulse} items={acvItems} />
                  )}
                  {arItems.length > 0 && (
                    <LinearEvolutionSection title="RESPIRATORIO" icon={Activity} items={arItems} />
                  )}
                  {tguItems.length > 0 && (
                    <LinearEvolutionSection title="RENAL" icon={Thermometer} items={tguItems} />
                  )}
                  {tgiItems.length > 0 && (
                    <LinearEvolutionSection title="GASTROINTESTINAL" icon={Activity} items={tgiItems} />
                  )}
                  {infectoItems.length > 0 && (
                    <LinearEvolutionSection title="INFECTOLOGIA" icon={Thermometer} items={infectoItems} />
                  )}
                  {neuroItems.length === 0 && acvItems.length === 0 && arItems.length === 0 && (
                    <p className="text-sm text-muted-foreground text-center py-4">
                      Nenhum dado de evolucao por sistemas disponivel.
                    </p>
                  )}
                </>
              )}
            </LinearSection>

            {labCondensed.length > 0 && (
              <LinearSection title="EXAMES COMPLEMENTARES" icon={FlaskConical}>
                <div className="space-y-3">
                  {labCondensed.map((lab, index) => (
                    <LabResultsHighlighter key={index} date={lab.date} results={lab.results} />
                  ))}
                </div>
              </LinearSection>
            )}

            {antibiotics.length > 0 && (
              <LinearSection title="ANTIMICROBIANOS" icon={Syringe}>
                <div className="space-y-3">
                  {antibiotics.map((med: any, index) => (
                    <div key={index} className="text-sm">
                      <p className="font-medium">
                        {index + 1}. {med.nome || med.name} - {med.dose} {med.via || med.route} {med.frequencia || med.frequency}
                      </p>
                    </div>
                  ))}
                </div>
              </LinearSection>
            )}

            {regularMeds.length > 0 && (
              <LinearSection title="PRESCRICOES" icon={Pill}>
                <div className="space-y-3">
                  {regularMeds.map((med: any, index) => (
                    <div key={index} className="text-sm">
                      <p className="font-medium">
                        {index + 1}. {med.nome || med.name} - {med.dose} {med.via || med.route} {med.frequencia || med.frequency}
                      </p>
                    </div>
                  ))}
                </div>
              </LinearSection>
            )}

            {evolutionData.responsaveis && (
              <LinearSection title="RESPONSAVEIS" icon={Users}>
                <div className="text-sm space-y-1">
                  {evolutionData.responsaveis.medico && (
                    <p><span className="font-medium">Medico Plantonista:</span> {evolutionData.responsaveis.medico}</p>
                  )}
                  {evolutionData.responsaveis.enfermeiro && (
                    <p><span className="font-medium">Enfermeiro Responsavel:</span> {evolutionData.responsaveis.enfermeiro}</p>
                  )}
                </div>
              </LinearSection>
            )}
          </>
        )}
      </main>
    </div>
  );
}
