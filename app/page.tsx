import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Activity, Users, FileText, Brain } from "lucide-react";
import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-16">
        <div className="flex flex-col items-center text-center mb-16">
          <div className="flex items-center gap-3 mb-6">
            <Activity className="h-12 w-12 text-primary" />
            <h1 className="text-4xl font-bold text-foreground">MONITORI UTI</h1>
          </div>
          <p className="text-xl text-muted-foreground max-w-2xl">
            Plataforma SaaS para automatizar evoluções médicas em UTI brasileiras
            utilizando Inteligência Artificial
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <Card className="hover-elevate">
            <CardHeader>
              <Users className="h-8 w-8 text-primary mb-2" />
              <CardTitle>Pacientes</CardTitle>
              <CardDescription>Gerencie pacientes internados</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Cadastro e acompanhamento de pacientes na UTI
              </p>
            </CardContent>
          </Card>

          <Card className="hover-elevate">
            <CardHeader>
              <FileText className="h-8 w-8 text-primary mb-2" />
              <CardTitle>Evoluções</CardTitle>
              <CardDescription>Documentação clínica</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Evoluções médicas automatizadas com IA
              </p>
            </CardContent>
          </Card>

          <Card className="hover-elevate">
            <CardHeader>
              <Brain className="h-8 w-8 text-primary mb-2" />
              <CardTitle>IA Claude</CardTitle>
              <CardDescription>Geração automática</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Textos clínicos gerados por inteligência artificial
              </p>
            </CardContent>
          </Card>

          <Card className="hover-elevate">
            <CardHeader>
              <Activity className="h-8 w-8 text-primary mb-2" />
              <CardTitle>Monitoramento</CardTitle>
              <CardDescription>Dashboard em tempo real</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Acompanhe todos os pacientes da UTI
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="flex justify-center gap-4">
          <Button size="lg" data-testid="button-start">
            Começar Agora
          </Button>
          <Button variant="outline" size="lg" data-testid="button-learn-more">
            Saiba Mais
          </Button>
        </div>
      </div>
    </main>
  );
}
