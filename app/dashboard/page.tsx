"use client";

import { useSession, signOut } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Activity, Users, FileText, Target, LogOut, Loader2, Bed, Play } from "lucide-react";
import { WelcomeShiftDialog } from "@/components/welcome-shift-dialog";

const mockPatients = [
  {
    id: 1,
    name: "Maria Silva Santos",
    bed: "UTI-01",
    status: "Crítico",
    lastEvolution: "19/12/2024 - 08:30",
  },
  {
    id: 2,
    name: "João Pedro Oliveira",
    bed: "UTI-02",
    status: "Estável",
    lastEvolution: "19/12/2024 - 07:45",
  },
  {
    id: 3,
    name: "Ana Carolina Lima",
    bed: "UTI-03",
    status: "Estável",
    lastEvolution: "18/12/2024 - 22:00",
  },
];

export default function DashboardPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [showWelcomeModal, setShowWelcomeModal] = useState(false);
  const [hasCheckedShift, setHasCheckedShift] = useState(false);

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
          <div className="flex items-center gap-4 flex-wrap">
            <span className="text-sm text-muted-foreground" data-testid="text-username">
              {session.user.name}
            </span>
            <Button
              variant="outline"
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
                Evoluções Hoje
              </CardTitle>
              <FileText className="h-5 w-5 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold" data-testid="stat-evolutions">3</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between gap-2 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Metas Cumpridas
              </CardTitle>
              <Target className="h-5 w-5 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold text-primary" data-testid="stat-goals">85%</p>
            </CardContent>
          </Card>
        </div>

        <div className="mb-8">
          <Button
            size="lg"
            onClick={handleOpenShiftModal}
            className="w-full md:w-auto"
            data-testid="button-new-shift"
          >
            <Play className="h-5 w-5 mr-2" />
            Iniciar Novo Plantão
          </Button>
        </div>

        <div>
          <h2 className="text-xl font-semibold mb-4">Pacientes na UTI</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {mockPatients.map((patient) => (
              <Card key={patient.id} className="hover-elevate" data-testid={`card-patient-${patient.id}`}>
                <CardHeader className="pb-2">
                  <div className="flex items-center justify-between gap-2">
                    <CardTitle className="text-base">{patient.name}</CardTitle>
                    <Badge
                      variant={patient.status === "Crítico" ? "destructive" : "secondary"}
                      data-testid={`badge-status-${patient.id}`}
                    >
                      {patient.status}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
                    <Bed className="h-4 w-4" />
                    <span>{patient.bed}</span>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Última evolução: {patient.lastEvolution}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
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
