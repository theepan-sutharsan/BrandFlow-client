"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Eye, RefreshCw, Sparkles, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { ExportButton } from "@/components/export-button";
import { ImportDialog } from "@/components/import-dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { getApiErrorMessage } from "@/lib/api-client";
import { formatDate, formatLabel } from "@/lib/utils";
import {
  deleteContentRequest,
  generateContentRequest,
  getContentRequests,
  importContentRequestsCsv,
} from "@/services/content-request";
import type { ContentRequest } from "@/types/content-request";

export function ContentHistoryView() {
  const router = useRouter();
  const [items, setItems] = useState<ContentRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [deleteId, setDeleteId] = useState<number | null>(null);

  const load = useCallback(() => {
    setLoading(true);
    getContentRequests(statusFilter !== "all" ? { status: statusFilter } : undefined)
      .then(setItems)
      .catch((e) => toast.error(getApiErrorMessage(e)))
      .finally(() => setLoading(false));
  }, [statusFilter]);

  useEffect(() => {
    load();
  }, [load]);

  const handleDelete = async () => {
    if (!deleteId) return;
    try {
      await deleteContentRequest(deleteId);
      toast.success("Deleted");
      setDeleteId(null);
      load();
    } catch (e) {
      toast.error(getApiErrorMessage(e));
    }
  };

  const handleGenerate = async (id: number) => {
    try {
      const res = await generateContentRequest(id);
      toast.success("Generation complete");
      router.push(`/content/${res.content_request.id}`);
    } catch (e) {
      toast.error(getApiErrorMessage(e));
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2 items-center justify-between">
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-40">
            <SelectValue placeholder="Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All statuses</SelectItem>
            <SelectItem value="pending">Pending</SelectItem>
            <SelectItem value="completed">Completed</SelectItem>
            <SelectItem value="failed">Failed</SelectItem>
          </SelectContent>
        </Select>
        <div className="flex gap-2">
          <ImportDialog
            title="Import topic queue"
            description="CSV: topic, content_type, platforms, language"
            onImport={importContentRequestsCsv}
            onSuccess={load}
          />
          <ExportButton
            options={[
              {
                label: "Export requests CSV",
                url: "/api/content-requests/export",
                filename: "content-requests.csv",
              },
              {
                label: "Export items CSV",
                url: "/api/content-items/export",
                filename: "content-items.csv",
              },
              {
                label: "Export items PDF",
                url: "/api/content-items/export?format=pdf",
                filename: "content-items.pdf",
              },
            ]}
          />
        </div>
      </div>

      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Topic</TableHead>
              <TableHead>Type</TableHead>
              <TableHead>Language</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Created</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {loading && (
              <TableRow>
                <TableCell colSpan={6} className="text-center text-muted-foreground">
                  Loading…
                </TableCell>
              </TableRow>
            )}
            {!loading && items.length === 0 && (
              <TableRow>
                <TableCell colSpan={6} className="text-center text-muted-foreground">
                  No content requests yet.
                </TableCell>
              </TableRow>
            )}
            {items.map((item) => (
              <TableRow key={item.id}>
                <TableCell className="font-medium max-w-xs truncate">{item.topic}</TableCell>
                <TableCell>{formatLabel(item.content_type)}</TableCell>
                <TableCell>{formatLabel(item.language)}</TableCell>
                <TableCell>
                  <Badge
                    variant={
                      item.status === "completed"
                        ? "success"
                        : item.status === "failed"
                          ? "destructive"
                          : "warning"
                    }
                  >
                    {formatLabel(item.status)}
                  </Badge>
                </TableCell>
                <TableCell>{formatDate(item.created_at)}</TableCell>
                <TableCell className="text-right space-x-1">
                  {item.status === "pending" && (
                    <Button size="icon" variant="ghost" onClick={() => handleGenerate(item.id)}>
                      <Sparkles className="h-4 w-4" />
                    </Button>
                  )}
                  <Button size="icon" variant="ghost" asChild>
                    <Link href={`/content/${item.id}`}>
                      <Eye className="h-4 w-4" />
                    </Link>
                  </Button>
                  <Button size="icon" variant="ghost" onClick={() => setDeleteId(item.id)}>
                    <Trash2 className="h-4 w-4 text-destructive" />
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      <Dialog open={deleteId !== null} onOpenChange={() => setDeleteId(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Delete content request?</DialogTitle>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDeleteId(null)}>
              Cancel
            </Button>
            <Button variant="destructive" onClick={handleDelete}>
              Delete
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
