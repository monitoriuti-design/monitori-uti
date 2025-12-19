"use client";

import { useState, useRef, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Upload, File, X, Check, Loader2 } from "lucide-react";

interface FileUploadProps {
  patientId: string;
  type: "EVOLUTION" | "EXAMS" | "FLUID_BALANCE" | "PRESCRIPTION";
  label: string;
  onUploadComplete?: (documentId: string) => void;
}

export function FileUpload({ patientId, type, label, onUploadComplete }: FileUploadProps) {
  const [file, setFile] = useState<File | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [uploadedId, setUploadedId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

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
    const droppedFile = e.dataTransfer.files[0];
    if (droppedFile) {
      setFile(droppedFile);
      setError(null);
      setUploadedId(null);
    }
  }, []);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      setFile(selectedFile);
      setError(null);
      setUploadedId(null);
    }
  };

  const handleUpload = async () => {
    if (!file || !patientId) return;

    setIsUploading(true);
    setProgress(0);
    setError(null);

    let progressInterval: NodeJS.Timeout | null = null;

    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("patientId", patientId);
      formData.append("type", type);

      progressInterval = setInterval(() => {
        setProgress((prev) => Math.min(prev + 10, 90));
      }, 100);

      const response = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || "Erro ao fazer upload");
      }

      const data = await response.json();
      setProgress(100);
      setUploadedId(data.documentId);
      onUploadComplete?.(data.documentId);
    } catch (err: any) {
      setError(err.message || "Erro ao fazer upload");
    } finally {
      if (progressInterval) clearInterval(progressInterval);
      setIsUploading(false);
    }
  };

  const handleRemove = () => {
    setFile(null);
    setUploadedId(null);
    setProgress(0);
    setError(null);
    if (inputRef.current) {
      inputRef.current.value = "";
    }
  };

  return (
    <Card className={isDragging ? "border-primary" : ""}>
      <CardContent className="p-4">
        <p className="text-sm font-medium mb-3">{label}</p>

        {!file ? (
          <div
            className="border-2 border-dashed rounded-md p-6 text-center cursor-pointer hover-elevate"
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            onClick={() => inputRef.current?.click()}
            data-testid={`dropzone-${type}`}
          >
            <Upload className="h-8 w-8 mx-auto mb-2 text-muted-foreground" />
            <p className="text-sm text-muted-foreground">
              Arraste um arquivo ou clique para selecionar
            </p>
            <input
              ref={inputRef}
              type="file"
              className="hidden"
              onChange={handleFileSelect}
              accept=".pdf,.jpg,.jpeg,.png,.doc,.docx"
              data-testid={`input-file-${type}`}
            />
          </div>
        ) : (
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <File className="h-5 w-5 text-muted-foreground" />
              <span className="text-sm flex-1 truncate">{file.name}</span>
              {!uploadedId && !isUploading && (
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={handleRemove}
                  data-testid={`button-remove-${type}`}
                >
                  <X className="h-4 w-4" />
                </Button>
              )}
              {uploadedId && (
                <Check className="h-5 w-5 text-primary" />
              )}
            </div>

            {isUploading && (
              <Progress value={progress} className="h-2" />
            )}

            {error && (
              <p className="text-sm text-destructive">{error}</p>
            )}

            {!uploadedId && !isUploading && (
              <Button
                onClick={handleUpload}
                className="w-full"
                disabled={!patientId}
                data-testid={`button-upload-${type}`}
              >
                {isUploading ? (
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                ) : (
                  <Upload className="h-4 w-4 mr-2" />
                )}
                Fazer Upload
              </Button>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
