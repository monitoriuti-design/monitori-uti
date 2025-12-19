"use client";

import { useState, useEffect } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { FileUpload } from "@/components/file-upload";
import { Activity, ArrowLeft, ArrowRight, Loader2 } from "lucide-react";
import Link from "next/link";

interface Patient {
  id: number;
  name: string;
  bed: string;
}

export default function IniciarPlantaoPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [patients, setPatients] = useState<Patient[]>([]);
  const [selectedPatientId, setSelectedPatientId] = useState<string>("");
  const [isLoading, setIsLoading] = useState(true);
  const [uploadedDocs, setUploadedDocs] = useState<Record<string, string>>({});

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login");
    }
  }, [status, router]);

  useEffect(() => {
    async function fetchPatients() {
      try {
        const response = await fetch("/api/patients");
        if (response.ok) {
          const data = await response.json();
          setPatients(data);
        }
      } catch (error) {
        console.error("Error fetching patients:", error);
      } finally {
        setIsLoading(false);
      }
    }

    fetchPatients();
  }, []);

  const handleUploadComplete = (type: string, documentId: string) => {
    setUploadedDocs((prev) => ({ ...prev, [type]: documentId }));
  };

  const hasAtLeastOneUpload = Object.keys(uploadedDocs).length > 0;

  if (status === "loading" || isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!session) {
    return null;
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b">
        <div className="container mx-auto px-4 py-4 flex items-center gap-4">
          <Link href="/dashboard">
            <Button variant="ghost" size="icon" data-testid="button-back">
              <ArrowLeft className="h-5 w-5" />
            </Button>
          </Link>
          <div className="flex items-center gap-3">
            <Activity className="h-6 w-6 text-primary" />
            <h1 className="text-lg font-bold">Iniciar Plantão</h1>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 max-w-3xl">
        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Selecione o Paciente</CardTitle>
          </CardHeader>
          <CardContent>
            <Select
              value={selectedPatientId}
              onValueChange={setSelectedPatientId}
            >
              <SelectTrigger data-testid="select-patient">
                <SelectValue placeholder="Escolha um paciente" />
              </SelectTrigger>
              <SelectContent>
                {patients.map((patient) => (
                  <SelectItem key={patient.id} value={String(patient.id)}>
                    {patient.name} - {patient.bed}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {patients.length === 0 && !isLoading && (
              <p className="text-sm text-muted-foreground mt-2">
                Nenhum paciente cadastrado. Cadastre pacientes primeiro.
              </p>
            )}
          </CardContent>
        </Card>

        {selectedPatientId && (
          <div className="space-y-4">
            <h2 className="text-lg font-semibold">Upload de Documentos</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <FileUpload
                patientId={selectedPatientId}
                type="EVOLUTION"
                label="Evolução Anterior"
                onUploadComplete={(id) => handleUploadComplete("EVOLUTION", id)}
              />
              
              <FileUpload
                patientId={selectedPatientId}
                type="FLUID_BALANCE"
                label="Balanço Hídrico"
                onUploadComplete={(id) => handleUploadComplete("FLUID_BALANCE", id)}
              />
              
              <FileUpload
                patientId={selectedPatientId}
                type="EXAMS"
                label="Exames Laboratoriais"
                onUploadComplete={(id) => handleUploadComplete("EXAMS", id)}
              />
              
              <FileUpload
                patientId={selectedPatientId}
                type="PRESCRIPTION"
                label="Prescrição"
                onUploadComplete={(id) => handleUploadComplete("PRESCRIPTION", id)}
              />
            </div>

            <div className="pt-4">
              <Button
                size="lg"
                disabled={!hasAtLeastOneUpload}
                className="w-full md:w-auto"
                data-testid="button-continue"
              >
                Continuar
                <ArrowRight className="h-5 w-5 ml-2" />
              </Button>
              {!hasAtLeastOneUpload && (
                <p className="text-sm text-muted-foreground mt-2">
                  Faça upload de pelo menos um documento para continuar
                </p>
              )}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
