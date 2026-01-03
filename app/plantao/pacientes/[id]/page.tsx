"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  ArrowLeft,
  Bed,
  Calendar,
  FileText,
  Activity,
  Brain,
  Heart,
  Wind,
  Thermometer,
  Pill,
  Droplets,
  AlertTriangle,
  Loader2,
} from "lucide-react";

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
  };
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
  intercorrencias?: Array<Record<string, any>>;
  alertas?: Array<{ tipo: string; valor: string; mensagem: string }>;
}

function SystemCard({ title, icon: Icon, data, colorClass }: { 
  title: string; 
  icon: any; 
  data: Record<string, any> | null; 
  colorClass: string;
}) {
  if (!data) return null;
  
  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="text-sm flex items-center gap-2">
          <Icon className={`h-4 w-4 ${colorClass}`} />
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-1 text-sm">
          {Object.entries(data).map(([key, value]) => {
            if (value === null || value === undefined) return null;
            const formattedKey = key.replace(/_/g, " ");
            return (
              <div key={key} className="flex justify-between gap-2">
                <span className="text-muted-foreground capitalize">{formattedKey}:</span>
                <span className="font-medium text-right">
                  {typeof value === "boolean" ? (value ? "Sim" : "Nao") : String(value)}
                </span>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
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
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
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

  const latestEvolution = patient.documents.find(d => d.type === "EVOLUTION" && d.parsedData);
  const evolutionData: EvolutionData | null = latestEvolution?.parsedData?.data as EvolutionData || null;

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b sticky top-0 bg-background z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between gap-4 flex-wrap">
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="icon" onClick={() => router.back()} data-testid="button-back-header">
              <ArrowLeft className="h-5 w-5" />
            </Button>
            <div>
              <h1 className="text-xl font-bold" data-testid="text-patient-name">{patient.name}</h1>
              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                <span className="flex items-center gap-1">
                  <Bed className="h-4 w-4" />
                  {patient.bed}
                </span>
                <span className="flex items-center gap-1">
                  <Calendar className="h-4 w-4" />
                  {evolutionData?.identificacao?.dias_internacao 
                    ? `D${evolutionData.identificacao.dias_internacao}` 
                    : new Date(patient.admissionDate).toLocaleDateString("pt-BR")}
                </span>
              </div>
            </div>
          </div>
          {evolutionData?.alertas && evolutionData.alertas.length > 0 && (
            <div className="flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-destructive" />
              <span className="text-sm text-destructive font-medium">
                {evolutionData.alertas.length} alerta(s)
              </span>
            </div>
          )}
        </div>
      </header>

      <main className="container mx-auto px-4 py-6">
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
          <Tabs defaultValue="resumo" className="space-y-6">
            <TabsList className="flex-wrap">
              <TabsTrigger value="resumo" data-testid="tab-resumo">Resumo</TabsTrigger>
              <TabsTrigger value="sistemas" data-testid="tab-sistemas">Sistemas</TabsTrigger>
              <TabsTrigger value="laboratorio" data-testid="tab-laboratorio">Laboratorio</TabsTrigger>
              <TabsTrigger value="medicacoes" data-testid="tab-medicacoes">Medicacoes</TabsTrigger>
            </TabsList>

            <TabsContent value="resumo" className="space-y-6">
              {evolutionData.alertas && evolutionData.alertas.length > 0 && (
                <Card className="border-destructive">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm flex items-center gap-2 text-destructive">
                      <AlertTriangle className="h-4 w-4" />
                      Alertas Criticos
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      {evolutionData.alertas.map((alerta, idx) => (
                        <div key={idx} className="flex items-center gap-2">
                          <Badge variant="destructive">{alerta.tipo}</Badge>
                          <span className="text-sm">{alerta.mensagem}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              )}

              {evolutionData.lista_problemas && evolutionData.lista_problemas.length > 0 && (
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm">Lista de Problemas</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      {evolutionData.lista_problemas.map((problema, idx) => (
                        <div key={idx} className="flex gap-2">
                          <Badge variant="outline">{problema.numero}</Badge>
                          <div>
                            <span className="font-medium">{problema.descricao}</span>
                            {problema.detalhes && (
                              <p className="text-sm text-muted-foreground">{problema.detalhes}</p>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              )}

              {evolutionData.dispositivos && evolutionData.dispositivos.length > 0 && (
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm">Dispositivos</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-2">
                      {evolutionData.dispositivos.map((disp, idx) => (
                        <Badge key={idx} variant="secondary">{disp}</Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              )}

              {evolutionData.profilaxias && (
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm">Profilaxias</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-1 text-sm">
                      {Object.entries(evolutionData.profilaxias).map(([key, value]) => (
                        value && (
                          <div key={key} className="flex justify-between gap-2">
                            <span className="text-muted-foreground uppercase">{key}:</span>
                            <span className="font-medium">{String(value)}</span>
                          </div>
                        )
                      ))}
                    </div>
                  </CardContent>
                </Card>
              )}
            </TabsContent>

            <TabsContent value="sistemas" className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <SystemCard 
                  title="Neurologico" 
                  icon={Brain} 
                  data={evolutionData.neuro || null} 
                  colorClass="text-purple-500" 
                />
                <SystemCard 
                  title="Cardiovascular" 
                  icon={Heart} 
                  data={evolutionData.acv || null} 
                  colorClass="text-red-500" 
                />
                <SystemCard 
                  title="Respiratorio" 
                  icon={Wind} 
                  data={evolutionData.ar || null} 
                  colorClass="text-blue-500" 
                />
                <SystemCard 
                  title="Infeccioso" 
                  icon={Thermometer} 
                  data={evolutionData.infecto || null} 
                  colorClass="text-orange-500" 
                />
                <SystemCard 
                  title="Gastrointestinal" 
                  icon={Pill} 
                  data={evolutionData.tgi || null} 
                  colorClass="text-green-500" 
                />
                <SystemCard 
                  title="Geniturinario" 
                  icon={Droplets} 
                  data={evolutionData.tgu || null} 
                  colorClass="text-yellow-500" 
                />
                <SystemCard 
                  title="Extremidades" 
                  icon={Activity} 
                  data={evolutionData.ext || null} 
                  colorClass="text-pink-500" 
                />
              </div>
            </TabsContent>

            <TabsContent value="laboratorio" className="space-y-4">
              {evolutionData.laboratorio && evolutionData.laboratorio.length > 0 ? (
                <ScrollArea className="h-[500px]">
                  <div className="space-y-4">
                    {evolutionData.laboratorio.map((lab, idx) => (
                      <Card key={idx}>
                        <CardHeader className="pb-2">
                          <CardTitle className="text-sm">
                            Exames - {lab.data || "Data nao informada"}
                          </CardTitle>
                        </CardHeader>
                        <CardContent>
                          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-sm">
                            {Object.entries(lab).filter(([key]) => key !== "data").map(([key, value]) => (
                              <div key={key} className="bg-muted/50 p-2 rounded-md">
                                <span className="text-muted-foreground uppercase text-xs">{key}</span>
                                <p className="font-medium">{String(value)}</p>
                              </div>
                            ))}
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </ScrollArea>
              ) : (
                <Card>
                  <CardContent className="pt-6 text-center text-muted-foreground">
                    Sem dados laboratoriais registrados
                  </CardContent>
                </Card>
              )}
            </TabsContent>

            <TabsContent value="medicacoes" className="space-y-4">
              {evolutionData.medicacoes_continuas && evolutionData.medicacoes_continuas.length > 0 ? (
                <ScrollArea className="h-[500px]">
                  <div className="space-y-2">
                    {evolutionData.medicacoes_continuas.map((med, idx) => (
                      <Card key={idx}>
                        <CardContent className="py-3">
                          <div className="flex items-center justify-between gap-2 flex-wrap">
                            <div className="flex items-center gap-2">
                              <Pill className="h-4 w-4 text-primary" />
                              <span className="font-medium">{med.nome}</span>
                            </div>
                            <div className="flex items-center gap-2 text-sm text-muted-foreground">
                              <Badge variant="outline">{med.dose}</Badge>
                              <Badge variant="secondary">{med.via}</Badge>
                              <span>{med.frequencia}</span>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </ScrollArea>
              ) : (
                <Card>
                  <CardContent className="pt-6 text-center text-muted-foreground">
                    Sem medicacoes registradas
                  </CardContent>
                </Card>
              )}
            </TabsContent>
          </Tabs>
        )}
      </main>
    </div>
  );
}
