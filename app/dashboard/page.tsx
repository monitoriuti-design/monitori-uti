"use client";

import { useSession, signOut } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Activity, Users, FileText, Target, LogOut, Loader2, Bed, Play, Trophy, Flame, Star, UserRoundX } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { WelcomeShiftDialog } from "@/components/welcome-shift-dialog";

interface PatientWithDocs {
  id: number;
  name: string;
  bed: string;
  admissionDate: string;
  documents?: Array<{
    uploadedAt: string;
    parsedData?: { data: Record<string, any> };
  }>;
}

export default function DashboardPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [showWelcomeModal, setShowWelcomeModal] = useState(false);
  const [hasCheckedShift, setHasCheckedShift] = useState(false);
  const [patients, setPatients] = useState<PatientWithDocs[]>([]);
  const [loadingPatients, setLoadingPatients] = useState(true);

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login");
    }
  }, [status, router]);

  useEffect(() => {
    if (status === "authenticated" && session && !hasCheckedShift) {
      const modalShownThisSession = sessionStorage.getItem("welcomeModalShown");
      if (!modalShownThisSession) {
        setShowWelcomeModal(true);
        sessionStorage.setItem("welcomeModalShown", "true");
      }
      setHasCheckedShift(true);
    }
  }, [status, session, hasCheckedShift]);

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
        setLoadingPatients(false);
      }
    }

    if (status === "authenticated") {
      fetchPatients();
    }
  }, [status]);

  const handleCloseModal = () => {
    setShowWelcomeModal(false);
  };

  const handleOpenShiftModal = () => {
    setShowWelcomeModal(true);
  };

  if (status === "loading") {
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
        <div className="container mx-auto px-4 py-4 flex items-center justify-between gap-4 flex-wrap">
          <div className="flex items-center gap-3">
            <Activity className="h-8 w-8 text-primary" />
            <h1 className="text-xl font-bold">MONITORI UTI</h1>
          </div>
          <div className="flex items-center gap-3 flex-wrap">
            <span className="text-sm text-muted-foreground" data-testid="text-username">
              {session.user.name}
            </span>
            <Button
              variant="outline"
              size="sm"
              onClick={handleOpenShiftModal}
              data-testid="button-new-shift"
            >
              <Play className="h-4 w-4 mr-2" />
              Novo Plantão
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => signOut({ callbackUrl: "/login" })}
              data-testid="button-logout"
            >
              <LogOut className="h-4 w-4 mr-2" />
              Sair
            </Button>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <Card className="mb-8">
          <CardContent className="pt-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex items-center gap-6 flex-wrap">
                <div className="flex items-center gap-2">
                  <Trophy className="h-6 w-6 text-yellow-500" />
                  <div>
                    <p className="text-2xl font-bold" data-testid="stat-points">245</p>
                    <p className="text-xs text-muted-foreground">pontos totais</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Flame className="h-6 w-6 text-orange-500" />
                  <div>
                    <p className="text-2xl font-bold" data-testid="stat-streak">3</p>
                    <p className="text-xs text-muted-foreground">dias seguidos</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Star className="h-6 w-6 text-primary" />
                  <div>
                    <p className="text-lg font-bold text-primary">APRENDIZ</p>
                    <p className="text-xs text-muted-foreground">nivel atual</p>
                  </div>
                </div>
              </div>
              <div className="flex-1 max-w-xs">
                <div className="flex items-center justify-between text-sm mb-1">
                  <span className="text-muted-foreground">Proximo nivel</span>
                  <span className="font-medium">255/500 pts</span>
                </div>
                <Progress value={51} className="h-2" />
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between gap-2 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Total de Pacientes
              </CardTitle>
              <Users className="h-5 w-5 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold" data-testid="stat-patients">8</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between gap-2 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Evolucoes Hoje
              </CardTitle>
              <FileText className="h-5 w-5 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold" data-testid="stat-evolutions">3</p>
            </CardContent>
          </Card>

          <Card 
            className="hover-elevate cursor-pointer"
            onClick={() => router.push("/plantao/metas")}
            data-testid="card-goals"
          >
            <CardHeader className="flex flex-row items-center justify-between gap-2 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Metas do Plantao
              </CardTitle>
              <Target className="h-5 w-5 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between gap-2">
                <p className="text-3xl font-bold text-primary" data-testid="stat-goals">4/12</p>
                <Badge variant="outline">Ver metas</Badge>
              </div>
            </CardContent>
          </Card>
        </div>

        <div>
          <h2 className="text-xl font-semibold mb-4">Pacientes na UTI</h2>
          {loadingPatients ? (
            <div className="flex items-center justify-center py-8">
              <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
            </div>
          ) : patients.length === 0 ? (
            <Card>
              <CardContent className="pt-6 text-center">
                <UserRoundX className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                <p className="text-lg font-medium mb-2">Nenhum paciente cadastrado</p>
                <p className="text-muted-foreground mb-4">
                  Inicie um plantao e envie evolucoes para ver seus pacientes aqui.
                </p>
                <Button onClick={handleOpenShiftModal} data-testid="button-start-shift-empty">
                  <Play className="h-4 w-4 mr-2" />
                  Iniciar Plantao
                </Button>
              </CardContent>
            </Card>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {patients.map((patient) => {
                const lastDoc = patient.documents?.[0];
                const lastEvolutionDate = lastDoc 
                  ? new Date(lastDoc.uploadedAt).toLocaleString("pt-BR", { dateStyle: "short", timeStyle: "short" })
                  : "Sem evolucao";
                const hasEvolution = patient.documents?.some(d => d.parsedData) || false;
                
                return (
                  <Card 
                    key={patient.id} 
                    className="hover-elevate cursor-pointer" 
                    onClick={() => router.push(`/plantao/pacientes/${patient.id}`)}
                    data-testid={`card-patient-${patient.id}`}
                  >
                    <CardHeader className="pb-2">
                      <div className="flex items-center justify-between gap-2">
                        <CardTitle className="text-base" data-testid={`text-patient-name-${patient.id}`}>
                          {patient.name}
                        </CardTitle>
                        <Badge
                          variant={hasEvolution ? "secondary" : "outline"}
                          data-testid={`badge-status-${patient.id}`}
                        >
                          {hasEvolution ? "Com evolucao" : "Pendente"}
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
                        <Bed className="h-4 w-4" />
                        <span>{patient.bed}</span>
                      </div>
                      <p className="text-xs text-muted-foreground">
                        Ultima evolucao: {lastEvolutionDate}
                      </p>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          )}
        </div>
      </main>

      <WelcomeShiftDialog
        userName={session.user.name?.split(" ")[0] || "Doutor"}
        open={showWelcomeModal}
        onClose={handleCloseModal}
      />
    </div>
  );
}
