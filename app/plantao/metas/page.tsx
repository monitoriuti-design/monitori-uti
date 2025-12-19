"use client";

import { useState, useEffect, type ReactNode } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Checkbox } from "@/components/ui/checkbox";
import { 
  Target, 
  FileText, 
  Activity, 
  Shield, 
  Trophy,
  Flame,
  ArrowLeft,
  ChevronDown,
  ChevronUp,
  Star
} from "lucide-react";
import { useRouter } from "next/navigation";

interface Goal {
  id: string;
  title: string;
  points: number;
  completed: boolean;
}

interface GoalCategory {
  id: string;
  label: string;
  color: string;
  icon: ReactNode;
  goals: Goal[];
  expanded: boolean;
}

export default function MetasPage() {
  const router = useRouter();
  const [categories, setCategories] = useState<GoalCategory[]>([
    {
      id: "documentation",
      label: "Documentacao",
      color: "#3B82F6",
      icon: <FileText className="h-5 w-5" />,
      expanded: true,
      goals: [
        { id: "read_evolution", title: "Evolucao anterior lida", points: 10, completed: false },
        { id: "analyze_bh", title: "Balanco hidrico analisado", points: 10, completed: false },
        { id: "review_exams", title: "Exames revisados", points: 10, completed: false },
        { id: "check_prescription", title: "Prescricao conferida", points: 10, completed: false },
      ],
    },
    {
      id: "clinical",
      label: "Metas Clinicas",
      color: "#10B981",
      icon: <Activity className="h-5 w-5" />,
      expanded: true,
      goals: [
        { id: "daily_awakening", title: "Despertar diario realizado", points: 20, completed: false },
        { id: "tre_performed", title: "TRE realizado", points: 20, completed: false },
        { id: "dva_weaning", title: "Desmame de DVA", points: 20, completed: false },
        { id: "lactate_control", title: "Lactato controle", points: 20, completed: false },
        { id: "sedation_target", title: "RASS alvo atingido", points: 20, completed: false },
      ],
    },
    {
      id: "bundles",
      label: "Bundles",
      color: "#8B5CF6",
      icon: <Shield className="h-5 w-5" />,
      expanded: true,
      goals: [
        { id: "vm_bundle", title: "Bundle VM completo", points: 30, completed: false },
        { id: "sepsis_bundle", title: "Bundle Sepse completo", points: 30, completed: false },
        { id: "catheter_bundle", title: "Bundle Cateter", points: 30, completed: false },
      ],
    },
  ]);

  const [totalPoints, setTotalPoints] = useState(0);
  const [completedCount, setCompletedCount] = useState(0);
  const [totalGoals, setTotalGoals] = useState(0);

  useEffect(() => {
    let points = 0;
    let completed = 0;
    let total = 0;

    categories.forEach((cat) => {
      cat.goals.forEach((goal) => {
        total++;
        if (goal.completed) {
          completed++;
          points += goal.points;
        }
      });
    });

    setTotalPoints(points);
    setCompletedCount(completed);
    setTotalGoals(total);
  }, [categories]);

  const toggleGoal = (categoryId: string, goalId: string) => {
    setCategories((prev) =>
      prev.map((cat) => {
        if (cat.id === categoryId) {
          return {
            ...cat,
            goals: cat.goals.map((goal) =>
              goal.id === goalId ? { ...goal, completed: !goal.completed } : goal
            ),
          };
        }
        return cat;
      })
    );
  };

  const toggleCategory = (categoryId: string) => {
    setCategories((prev) =>
      prev.map((cat) =>
        cat.id === categoryId ? { ...cat, expanded: !cat.expanded } : cat
      )
    );
  };

  const progress = totalGoals > 0 ? (completedCount / totalGoals) * 100 : 0;

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-3xl mx-auto space-y-6">
        <div className="flex items-center gap-4">
          <Button 
            variant="ghost" 
            size="icon" 
            onClick={() => router.push("/dashboard")}
            data-testid="button-back"
          >
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div>
            <h1 className="text-2xl font-bold flex items-center gap-2">
              <Target className="h-6 w-6 text-primary" />
              Metas do Plantao
            </h1>
            <p className="text-muted-foreground text-sm">
              Complete metas para ganhar pontos
            </p>
          </div>
        </div>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between gap-4 mb-4">
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <Trophy className="h-5 w-5 text-yellow-500" />
                  <span className="text-2xl font-bold">{totalPoints}</span>
                  <span className="text-muted-foreground">pontos</span>
                </div>
                <div className="flex items-center gap-2">
                  <Flame className="h-5 w-5 text-orange-500" />
                  <span className="text-lg font-medium">3</span>
                  <span className="text-muted-foreground text-sm">streak</span>
                </div>
              </div>
              <Badge variant="outline">
                {completedCount}/{totalGoals} metas
              </Badge>
            </div>
            <Progress value={progress} className="h-2" />
          </CardContent>
        </Card>

        <div className="space-y-4">
          {categories.map((category) => (
            <Card key={category.id}>
              <CardHeader 
                className="cursor-pointer pb-2"
                onClick={() => toggleCategory(category.id)}
              >
                <CardTitle className="text-lg flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span style={{ color: category.color }}>{category.icon}</span>
                    {category.label}
                    <Badge variant="secondary" className="ml-2">
                      {category.goals.filter((g) => g.completed).length}/{category.goals.length}
                    </Badge>
                  </div>
                  {category.expanded ? (
                    <ChevronUp className="h-5 w-5 text-muted-foreground" />
                  ) : (
                    <ChevronDown className="h-5 w-5 text-muted-foreground" />
                  )}
                </CardTitle>
              </CardHeader>
              {category.expanded && (
                <CardContent className="pt-0">
                  <div className="space-y-3">
                    {category.goals.map((goal) => (
                      <div
                        key={goal.id}
                        className={`flex items-center justify-between p-3 rounded-md hover-elevate cursor-pointer ${
                          goal.completed ? "bg-primary/5" : "bg-muted/50"
                        }`}
                        onClick={() => toggleGoal(category.id, goal.id)}
                        data-testid={`goal-${goal.id}`}
                      >
                        <div className="flex items-center gap-3">
                          <Checkbox
                            checked={goal.completed}
                            onCheckedChange={() => {}}
                            onClick={(e) => {
                              e.stopPropagation();
                              toggleGoal(category.id, goal.id);
                            }}
                            data-testid={`checkbox-${goal.id}`}
                          />
                          <span
                            className={goal.completed ? "line-through text-muted-foreground" : ""}
                          >
                            {goal.title}
                          </span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Star className="h-4 w-4 text-yellow-500" />
                          <span className="text-sm font-medium">{goal.points}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              )}
            </Card>
          ))}
        </div>

        <Card className="border-primary/20">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="font-medium">Bonus: Todas as metas</p>
                <p className="text-sm text-muted-foreground">
                  Complete todas as metas para ganhar 50 pontos extras
                </p>
              </div>
              <div className="flex items-center gap-2">
                <Star className="h-5 w-5 text-yellow-500" />
                <span className="text-xl font-bold">+50</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="flex justify-center pt-4">
          <Button
            onClick={() => router.push("/dashboard")}
            size="lg"
            data-testid="button-finish-shift"
          >
            Finalizar Plantao
          </Button>
        </div>
      </div>
    </div>
  );
}
