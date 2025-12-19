"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { FileText, FileType, UserPlus, X } from "lucide-react";

interface WelcomeShiftDialogProps {
  userName: string;
  open: boolean;
  onClose: () => void;
}

export function WelcomeShiftDialog({
  userName,
  open,
  onClose,
}: WelcomeShiftDialogProps) {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);

  const startShift = async (entrySource: string, redirectPath: string) => {
    setIsLoading(true);
    try {
      const response = await fetch("/api/shifts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ entrySource }),
      });

      if (response.ok) {
        router.push(redirectPath);
      }
    } catch (error) {
      console.error("Error starting shift:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handlePdfUpload = () => startShift("PDF", "/plantao/evolucoes?tipo=pdf");
  const handleWordUpload = () => startShift("WORD", "/plantao/evolucoes?tipo=word");
  const handleManualEntry = () => startShift("MANUAL", "/plantao/pacientes/novo");

  return (
    <Dialog open={open} onOpenChange={(isOpen) => !isOpen && onClose()}>
      <DialogContent className="sm:max-w-md">
        <button
          onClick={onClose}
          className="absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
          data-testid="button-close-welcome"
        >
          <X className="h-4 w-4" />
          <span className="sr-only">Fechar</span>
        </button>
        
        <DialogHeader>
          <DialogTitle className="text-xl text-center">
            Seja bem-vindo Dr. {userName}, vamos iniciar nosso plantão?
          </DialogTitle>
          <DialogDescription className="text-center text-muted-foreground">
            Escolha como deseja começar seu plantão
          </DialogDescription>
        </DialogHeader>

        <div className="flex flex-col gap-3 mt-4">
          <Button
            variant="outline"
            className="justify-start gap-3 h-14"
            onClick={handlePdfUpload}
            disabled={isLoading}
            data-testid="button-insert-pdf"
          >
            <FileText className="h-5 w-5 text-primary" />
            <span>Inserir evoluções em PDF</span>
          </Button>

          <Button
            variant="outline"
            className="justify-start gap-3 h-14"
            onClick={handleWordUpload}
            disabled={isLoading}
            data-testid="button-insert-word"
          >
            <FileType className="h-5 w-5 text-primary" />
            <span>Inserir evoluções em Word</span>
          </Button>

          <Button
            variant="outline"
            className="justify-start gap-3 h-14"
            onClick={handleManualEntry}
            disabled={isLoading}
            data-testid="button-insert-manual"
          >
            <UserPlus className="h-5 w-5 text-primary" />
            <span>Inserir pacientes manualmente</span>
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
