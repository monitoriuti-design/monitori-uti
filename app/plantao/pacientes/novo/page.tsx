"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { UserPlus, Save, Plus } from "lucide-react";

const patientSchema = z.object({
  name: z.string().min(3, "Nome deve ter pelo menos 3 caracteres"),
  bed: z.string().min(1, "Leito é obrigatório"),
  age: z.string().optional(),
  sex: z.string().optional(),
  registration: z.string().optional(),
  diagnosis: z.string().optional(),
});

type PatientForm = z.infer<typeof patientSchema>;

export default function NovoPacientePage() {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [savedPatients, setSavedPatients] = useState<string[]>([]);

  const form = useForm<PatientForm>({
    resolver: zodResolver(patientSchema),
    defaultValues: {
      name: "",
      bed: "",
      age: "",
      sex: "",
      registration: "",
      diagnosis: "",
    },
  });

  const onSubmit = async (data: PatientForm) => {
    setIsSubmitting(true);
    try {
      const response = await fetch("/api/patients", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.name,
          bed: data.bed,
        }),
      });

      if (response.ok) {
        const patient = await response.json();
        setSavedPatients(prev => [...prev, patient.name]);
        form.reset();
      }
    } catch (error) {
      console.error("Error creating patient:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleFinish = () => {
    router.push("/dashboard");
  };

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-2xl mx-auto space-y-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <UserPlus className="h-6 w-6 text-primary" />
              Cadastrar Paciente Manualmente
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem className="col-span-2">
                        <FormLabel>Nome Completo</FormLabel>
                        <FormControl>
                          <Input
                            placeholder="Nome do paciente"
                            {...field}
                            data-testid="input-patient-name"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="bed"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Leito</FormLabel>
                        <FormControl>
                          <Input
                            placeholder="Ex: UTI-01"
                            {...field}
                            data-testid="input-patient-bed"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="registration"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Registro/Prontuário</FormLabel>
                        <FormControl>
                          <Input
                            placeholder="Número do prontuário"
                            {...field}
                            data-testid="input-patient-registration"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="age"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Idade</FormLabel>
                        <FormControl>
                          <Input
                            placeholder="Ex: 65"
                            {...field}
                            data-testid="input-patient-age"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="sex"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Sexo</FormLabel>
                        <Select
                          onValueChange={field.onChange}
                          defaultValue={field.value}
                        >
                          <FormControl>
                            <SelectTrigger data-testid="select-patient-sex">
                              <SelectValue placeholder="Selecione" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="M">Masculino</SelectItem>
                            <SelectItem value="F">Feminino</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="diagnosis"
                    render={({ field }) => (
                      <FormItem className="col-span-2">
                        <FormLabel>Diagnóstico Principal</FormLabel>
                        <FormControl>
                          <Input
                            placeholder="Diagnóstico de admissão"
                            {...field}
                            data-testid="input-patient-diagnosis"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <div className="flex gap-3 pt-4">
                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="flex-1"
                    data-testid="button-save-patient"
                  >
                    <Save className="h-4 w-4 mr-2" />
                    Salvar Paciente
                  </Button>

                  <Button
                    type="button"
                    variant="outline"
                    onClick={handleFinish}
                    disabled={savedPatients.length === 0}
                    data-testid="button-finish"
                  >
                    Finalizar
                  </Button>
                </div>
              </form>
            </Form>
          </CardContent>
        </Card>

        {savedPatients.length > 0 && (
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Pacientes Cadastrados</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {savedPatients.map((name, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-2 p-2 bg-muted rounded-md"
                    data-testid={`patient-saved-${index}`}
                  >
                    <Plus className="h-4 w-4 text-primary" />
                    <span className="text-sm">{name}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
