"use client";

import { Download } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { downloadBlob } from "@/lib/download";
import { getApiErrorMessage } from "@/lib/api-client";

interface ExportOption {
  label: string;
  url: string;
  filename: string;
}

interface ExportButtonProps {
  options: ExportOption[];
  label?: string;
}

export function ExportButton({ options, label = "Export" }: ExportButtonProps) {
  const handleExport = async (opt: ExportOption) => {
    try {
      await downloadBlob(opt.url, opt.filename);
      toast.success(`${opt.label} downloaded`);
    } catch (err) {
      toast.error(getApiErrorMessage(err));
    }
  };

  if (options.length === 1) {
    return (
      <Button variant="outline" size="sm" onClick={() => handleExport(options[0])}>
        <Download className="h-4 w-4" />
        {options[0].label}
      </Button>
    );
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" size="sm">
          <Download className="h-4 w-4" />
          {label}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        {options.map((opt) => (
          <DropdownMenuItem key={opt.url} onClick={() => handleExport(opt)}>
            {opt.label}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
