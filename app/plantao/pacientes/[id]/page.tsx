"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  ArrowLeft,
  FileText,
  Activity,
  Brain,
  Heart,
  Wind,
  Thermometer,
  Droplets,
  AlertTriangle,
  Loader2,
  User,
} from "lucide-react";
import { PatientHeader } from "@/components/evolution/PatientHeader";
import { ProblemsList } from "@/components/evolution/ProblemsList";
import { EvolutionSection } from "@/components/evolution/EvolutionSection";
import { MedicationList } from "@/components/evolution/MedicationList";
import { LabResults } from "@/components/evolution/LabResults";
import { MedicalHistory } from "@/components/evolution/MedicalHistory";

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
  lista_problemas?: Array<{ numero: string; descricao: string; detalhes?: string }>;
  neuro?: Record<string, any>;
  acv?: Record<string, any>;
  ar?: Record<string, any>;
  infecto?: Record<string, any>;
  tgi?: Record<string, any>;
  tgu?: Record<string, any>;
  ext?: Record<string, any>;
  dispositivos?: string[];
  profilaxias?: Record<string, any>;
  laboratorio?: Array<Record<string, any>>;
  medicacoes_continuas?: Array<Record<string, any>>;
  antimicrobianos?: Array<Record<string, any>>;
  intercorrencias?: Array<Record<string, any>>;
  alertas?: Array<{ tipo: string; valor: string; mensagem: string }>;
}

function convertToItems(data: Record<string, any> | null): Array<{ label: string; value: string; status?: 'normal' | 'alert' | 'warning' }> {
  if (!data) return [];
  return Object.entries(data)
    .filter(([_, value]) => value !== null && value !== undefined && value !== '')
    .map(([key, value]) => ({
      label: key.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase()),
      value: typeof value === 'boolean' ? (value ? 'Sim' : 'Nao') : String(value),
    }));
}

export default function PatientEvolutionPage() {
  const params = useParams();
  const router = useRouter();
  const [patient, setPatient] = useState<PatientData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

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
        <Card className="max-w-md">
          <CardContent className="pt-6 text-center">
            <AlertTriangle className="h-12 w-12 text-destructive mx-auto mb-4" />
            <p className="text-lg font-medium mb-2">Erro</p>
            <p className="text-muted-foreground mb-4">{error || "Paciente nao encontrado"}</p>
            <Button onClick={() => router.back()} data-testid="button-back">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Voltar
            </Button>
          </CardContent>
        </Card>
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
    daysAdmitted: evolutionData?.identificacao?.dias_internacao,
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="bg-card border-b sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between gap-4 flex-wrap">
            <div className="flex items-center gap-3">
              <Button variant="ghost" size="icon" onClick={() => router.back()} data-testid="button-back-header">
                <ArrowLeft className="h-5 w-5" />
              </Button>
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                <Activity className="w-6 h-6 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-xl font-bold">Monitori</h1>
                <p className="text-xs text-muted-foreground">Assistente Pessoal de UTI</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              {evolutionData?.alertas && evolutionData.alertas.length > 0 && (
                <Badge variant="destructive" className="gap-1">
                  <AlertTriangle className="h-3 w-3" />
                  {evolutionData.alertas.length} alerta(s)
                </Badge>
              )}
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

      <main className="max-w-7xl mx-auto px-6 py-8">
        <PatientHeader patient={patientInfo} />

        {!evolutionData ? (
          <Card>
            <CardContent className="pt-6 text-center">
              <FileText className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <p className="text-lg font-medium mb-2">Sem evolucoes</p>
              <p className="text-muted-foreground">
                Nenhuma evolucao foi registrada para este paciente.
              </p>
            </CardContent>
          </Card>
        ) : (
          <Tabs defaultValue="evolution" className="space-y-6">
            <TabsList className="grid w-full grid-cols-4 lg:w-auto lg:inline-grid">
              <TabsTrigger value="evolution" data-testid="tab-evolucao">Evolucao</TabsTrigger>
              <TabsTrigger value="problems" data-testid="tab-problemas">Problemas</TabsTrigger>
              <TabsTrigger value="exams" data-testid="tab-exames">Exames</TabsTrigger>
              <TabsTrigger value="medications" data-testid="tab-medicacoes">Medicacoes</TabsTrigger>
            </TabsList>

            <TabsContent value="evolution" className="space-y-6">
              {evolutionData.alertas && evolutionData.alertas.length > 0 && (
                <Card className="border-destructive">
                  <CardContent className="pt-5">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-10 h-10 bg-destructive/10 rounded-lg flex items-center justify-center border border-destructive/20">
                        <AlertTriangle className="w-5 h-5 text-destructive" />
                      </div>
                      <h3 className="font-semibold text-destructive">Alertas Criticos</h3>
                    </div>
                    <div className="space-y-2">
                      {evolutionData.alertas.map((alerta, idx) => (
                        <div key={idx} className="flex items-center gap-2 p-2 bg-destructive/5 rounded-md">
                          <Badge variant="destructive">{alerta.tipo}</Badge>
                          <span className="text-sm">{alerta.mensagem}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              )}

              {evolutionData.historico_admissao && (
                <MedicalHistory content={evolutionData.historico_admissao} />
              )}
              
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <EvolutionSection
                  title="Neurologico"
                  icon={Brain}
                  items={convertToItems(evolutionData.neuro)}
                  color="purple"
                />
                <EvolutionSection
                  title="Cardiovascular"
                  icon={Heart}
                  items={convertToItems(evolutionData.acv)}
                  color="red"
                />
                <EvolutionSection
                  title="Respiratorio"
                  icon={Wind}
                  items={convertToItems(evolutionData.ar)}
                  color="blue"
                />
                <EvolutionSection
                  title="Infectologia"
                  icon={Thermometer}
                  items={convertToItems(evolutionData.infecto)}
                  color="orange"
                />
                <EvolutionSection
                  title="Gastrointestinal"
                  icon={Activity}
                  items={convertToItems(evolutionData.tgi)}
                  color="green"
                />
                <EvolutionSection
                  title="Geniturinario"
                  icon={Droplets}
                  items={convertToItems(evolutionData.tgu)}
                  color="yellow"
                />
              </div>

              {evolutionData.dispositivos && evolutionData.dispositivos.length > 0 && (
                <Card className="p-5">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 bg-muted rounded-lg flex items-center justify-center">
                      <Activity className="w-5 h-5 text-muted-foreground" />
                    </div>
                    <h3 className="font-semibold">Dispositivos</h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {evolutionData.dispositivos.map((disp, idx) => (
                      <Badge key={idx} variant="secondary">{disp}</Badge>
                    ))}
                  </div>
                </Card>
              )}
            </TabsContent>

            <TabsContent value="problems">
              {evolutionData.lista_problemas && evolutionData.lista_problemas.length > 0 ? (
                <ProblemsList problems={evolutionData.lista_problemas} />
              ) : (
                <Card>
                  <CardContent className="pt-6 text-center text-muted-foreground">
                    Nenhum problema listado
                  </CardContent>
                </Card>
              )}
            </TabsContent>

            <TabsContent value="exams">
              <ScrollArea className="h-[600px]">
                {evolutionData.laboratorio && evolutionData.laboratorio.length > 0 ? (
                  <LabResults results={evolutionData.laboratorio} />
                ) : (
                  <Card>
                    <CardContent className="pt-6 text-center text-muted-foreground">
                      Sem dados laboratoriais registrados
                    </CardContent>
                  </Card>
                )}
              </ScrollArea>
            </TabsContent>

            <TabsContent value="medications" className="space-y-6">
              <ScrollArea className="h-[600px]">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {evolutionData.antimicrobianos && evolutionData.antimicrobianos.length > 0 && (
                    <MedicationList
                      medications={evolutionData.antimicrobianos}
                      title="Antimicrobianos"
                      type="antibiotic"
                    />
                  )}
                  {evolutionData.medicacoes_continuas && evolutionData.medicacoes_continuas.length > 0 && (
                    <MedicationList
                      medications={evolutionData.medicacoes_continuas}
                      title="Prescricoes Regulares"
                      type="regular"
                    />
                  )}
                </div>
                {(!evolutionData.antimicrobianos || evolutionData.antimicrobianos.length === 0) && 
                 (!evolutionData.medicacoes_continuas || evolutionData.medicacoes_continuas.length === 0) && (
                  <Card>
                    <CardContent className="pt-6 text-center text-muted-foreground">
                      Sem medicacoes registradas
                    </CardContent>
                  </Card>
                )}
              </ScrollArea>
            </TabsContent>
          </Tabs>
        )}

        <div className="mt-8 p-4 bg-card rounded-lg border text-center">
          <p className="text-sm text-muted-foreground">
            <span className="font-medium">Evolucao gerada por IA</span> - Sempre revise os dados antes de utilizar
          </p>
        </div>
      </main>
    </div>
  );
}
