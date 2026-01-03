"use client";

import { useState, useRef, useCallback } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { 
  Upload, 
  FileText, 
  FileType, 
  Check, 
  AlertCircle, 
  ArrowRight,
  Loader2,
  Brain,
  Edit
} from "lucide-react";

interface ParsedResult {
  documentId: string;
  fileName: string;
  data: Record<string, any> | null;
  patientId?: number;
  patient?: { id: number; name: string; bed: string };
  error?: string;
}

export default function EvolucoesPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const tipo = searchParams.get("tipo") || "pdf";
  const inputRef = useRef<HTMLInputElement>(null);

  const [files, setFiles] = useState<File[]>([]);
  const [isDragging, setIsDragging] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [isParsing, setIsParsing] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [parsedResults, setParsedResults] = useState<ParsedResult[]>([]);
  const [error, setError] = useState<string | null>(null);

  const acceptedTypes = tipo === "pdf" 
    ? ".pdf,application/pdf" 
    : ".doc,.docx,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document";

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const droppedFiles = Array.from(e.dataTransfer.files);
    setFiles(prev => [...prev, ...droppedFiles]);
    setError(null);
  }, []);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFiles = Array.from(e.target.files || []);
    setFiles(prev => [...prev, ...selectedFiles]);
    setError(null);
  };

  const parseDocument = async (documentId: string, fileName: string): Promise<ParsedResult> => {
    try {
      const shiftId = sessionStorage.getItem("currentShiftId");
      const response = await fetch("/api/parse", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ documentId, shiftId }),
      });

      const result = await response.json();
      
      if (!response.ok) {
        return { documentId, fileName, data: null, error: result.error };
      }

      return { 
        documentId, 
        fileName, 
        data: result.data,
        patientId: result.patientId,
        patient: result.patient,
      };
    } catch (err: any) {
      return { documentId, fileName, data: null, error: err.message };
    }
  };

  const handleUpload = async () => {
    if (files.length === 0) return;

    setIsUploading(true);
    setUploadProgress(0);
    setError(null);
    setParsedResults([]);

    let progressInterval: NodeJS.Timeout | null = null;
    const uploadedDocs: { documentId: string; fileName: string }[] = [];

    try {
      progressInterval = setInterval(() => {
        setUploadProgress(prev => Math.min(prev + 5, 45));
      }, 200);

      for (const file of files) {
        const formData = new FormData();
        formData.append("file", file);
        formData.append("type", "EVOLUTION");

        const response = await fetch("/api/upload", {
          method: "POST",
          body: formData,
        });

        if (!response.ok) {
          throw new Error(`Erro ao enviar ${file.name}`);
        }

        const data = await response.json();
        uploadedDocs.push({ documentId: data.documentId, fileName: file.name });
      }

      setUploadProgress(50);
      if (progressInterval) clearInterval(progressInterval);
      setIsUploading(false);

      setIsParsing(true);
      progressInterval = setInterval(() => {
        setUploadProgress(prev => Math.min(prev + 2, 95));
      }, 500);

      const results: ParsedResult[] = [];
      for (const doc of uploadedDocs) {
        const result = await parseDocument(doc.documentId, doc.fileName);
        results.push(result);
        setParsedResults([...results]);
      }

      setUploadProgress(100);
    } catch (err: any) {
      setError(err.message || "Erro ao fazer upload");
    } finally {
      if (progressInterval) clearInterval(progressInterval);
      setIsUploading(false);
      setIsParsing(false);
    }
  };

  const handleContinue = () => {
    const firstPatient = parsedResults.find(r => r.patientId);
    if (firstPatient?.patientId) {
      router.push(`/plantao/pacientes/${firstPatient.patientId}`);
    } else {
      router.push("/dashboard");
    }
  };

  const handleViewPatient = (patientId: number) => {
    router.push(`/plantao/pacientes/${patientId}`);
  };

  const removeFile = (index: number) => {
    setFiles(prev => prev.filter((_, i) => i !== index));
  };

  const renderExtractedData = (data: Record<string, any>) => {
    return Object.entries(data).map(([key, value]) => (
      <div key={key} className="border-b border-border pb-2 last:border-0">
        <p className="text-xs text-muted-foreground uppercase">{key}</p>
        <p className="text-sm">
          {typeof value === "object" ? JSON.stringify(value, null, 2) : String(value)}
        </p>
      </div>
    ));
  };

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-3xl mx-auto space-y-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              {tipo === "pdf" ? (
                <FileText className="h-6 w-6 text-primary" />
              ) : (
                <FileType className="h-6 w-6 text-primary" />
              )}
              Inserir Evoluções em {tipo.toUpperCase()}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div
              className={`border-2 border-dashed rounded-md p-8 text-center cursor-pointer hover-elevate ${
                isDragging ? "border-primary bg-primary/5" : "border-muted"
              }`}
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
              onClick={() => inputRef.current?.click()}
              data-testid="dropzone-evolution"
            >
              <Upload className="h-10 w-10 mx-auto mb-3 text-muted-foreground" />
              <p className="text-muted-foreground">
                Arraste arquivos {tipo.toUpperCase()} ou clique para selecionar
              </p>
              <p className="text-sm text-muted-foreground mt-1">
                Você pode selecionar múltiplos arquivos
              </p>
              <input
                ref={inputRef}
                type="file"
                accept={acceptedTypes}
                multiple
                onChange={handleFileSelect}
                className="hidden"
                data-testid="input-file-evolution"
              />
            </div>

            {files.length > 0 && parsedResults.length === 0 && (
              <div className="space-y-2">
                <p className="text-sm font-medium">Arquivos selecionados:</p>
                {files.map((file, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-2 bg-muted rounded-md"
                  >
                    <span className="text-sm truncate flex-1">{file.name}</span>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => removeFile(index)}
                      disabled={isUploading || isParsing}
                      data-testid={`button-remove-file-${index}`}
                    >
                      Remover
                    </Button>
                  </div>
                ))}
              </div>
            )}

            {(isUploading || isParsing) && (
              <div className="space-y-2">
                <Progress value={uploadProgress} />
                <div className="flex items-center justify-center gap-2 text-muted-foreground">
                  {isParsing ? (
                    <>
                      <Brain className="h-4 w-4 animate-pulse" />
                      <span className="text-sm">Processando com IA...</span>
                    </>
                  ) : (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span className="text-sm">Enviando arquivos...</span>
                    </>
                  )}
                </div>
              </div>
            )}

            {error && (
              <div className="flex items-center gap-2 text-destructive">
                <AlertCircle className="h-4 w-4" />
                <span className="text-sm">{error}</span>
              </div>
            )}

            <div className="flex gap-3 pt-4">
              <Button
                onClick={handleUpload}
                disabled={files.length === 0 || isUploading || isParsing}
                className="flex-1"
                data-testid="button-upload-files"
              >
                <Upload className="h-4 w-4 mr-2" />
                Enviar e Processar
              </Button>

              <Button
                variant="outline"
                onClick={handleContinue}
                disabled={parsedResults.length === 0}
                data-testid="button-continue"
              >
                Continuar
                <ArrowRight className="h-4 w-4 ml-2" />
              </Button>
            </div>
          </CardContent>
        </Card>

        {parsedResults.length > 0 && (
          <div className="space-y-4">
            <h2 className="text-lg font-semibold flex items-center gap-2">
              <Brain className="h-5 w-5 text-primary" />
              Dados Extraídos
            </h2>
            
            {parsedResults.map((result, index) => (
              <Card key={index}>
                <CardHeader className="pb-2">
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <CardTitle className="text-base flex items-center gap-2">
                      <FileText className="h-4 w-4" />
                      {result.fileName}
                    </CardTitle>
                    <div className="flex items-center gap-2">
                      {result.patient && (
                        <Button 
                          variant="outline" 
                          size="sm" 
                          onClick={() => handleViewPatient(result.patientId!)}
                          data-testid={`button-view-patient-${index}`}
                        >
                          Ver {result.patient.name.split(" ")[0]}
                          <ArrowRight className="h-4 w-4 ml-1" />
                        </Button>
                      )}
                      {result.data && (
                        <Button variant="ghost" size="sm" data-testid={`button-edit-${index}`}>
                          <Edit className="h-4 w-4 mr-1" />
                          Editar
                        </Button>
                      )}
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  {result.error ? (
                    <div className="flex items-center gap-2 text-destructive">
                      <AlertCircle className="h-4 w-4" />
                      <span className="text-sm">{result.error}</span>
                    </div>
                  ) : result.data ? (
                    <div className="space-y-2">
                      {renderExtractedData(result.data)}
                    </div>
                  ) : (
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span className="text-sm">Processando...</span>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
