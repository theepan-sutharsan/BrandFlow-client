"use client";

import { useState } from "react";
import { Upload } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { getApiErrorMessage } from "@/lib/api-client";

interface ImportResult {
  created: number;
  skipped: number;
  errors: { row: number; message: string }[];
}

interface ImportDialogProps {
  title: string;
  description?: string;
  onImport: (file: File) => Promise<ImportResult>;
  onSuccess?: () => void;
}

export function ImportDialog({ title, description, onImport, onSuccess }: ImportDialogProps) {
  const [open, setOpen] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<ImportResult | null>(null);

  const handleSubmit = async () => {
    if (!file) {
      toast.error("Please select a CSV file");
      return;
    }
    setLoading(true);
    try {
      const res = await onImport(file);
      setResult(res);
      toast.success(`Imported ${res.created} rows (${res.skipped} skipped)`);
      onSuccess?.();
    } catch (err) {
      toast.error(getApiErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  const handleOpenChange = (next: boolean) => {
    setOpen(next);
    if (!next) {
      setFile(null);
      setResult(null);
    }
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>
        <Button variant="outline" size="sm">
          <Upload className="h-4 w-4" />
          Import CSV
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          {description && <DialogDescription>{description}</DialogDescription>}
        </DialogHeader>
        <Input
          type="file"
          accept=".csv"
          onChange={(e) => setFile(e.target.files?.[0] ?? null)}
        />
        {result && (
          <div className="rounded-md border p-3 text-sm space-y-2">
            <p>Created: {result.created}</p>
            <p>Skipped: {result.skipped}</p>
            {result.errors.length > 0 && (
              <ul className="list-disc pl-4 text-destructive max-h-32 overflow-auto">
                {result.errors.map((e) => (
                  <li key={e.row}>Row {e.row}: {e.message}</li>
                ))}
              </ul>
            )}
          </div>
        )}
        <DialogFooter>
          <Button onClick={handleSubmit} disabled={loading || !file}>
            {loading ? "Importing…" : "Import"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
