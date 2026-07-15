"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { Eye, Trash2 } from "lucide-react";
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
import { deleteContentRequest, getContentRequest, getContentRequests } from "@/services/content-request";
import type { ContentRequest } from "@/types/content-request";

export function AdminContentRequestListView() {
  const [items, setItems] = useState<ContentRequest[]>([]);
  const [deleteId, setDeleteId] = useState<number | null>(null);

  const load = useCallback(() => {
    getContentRequests().then(setItems).catch((e) => toast.error(getApiErrorMessage(e)));
  }, []);

  useEffect(() => { load(); }, [load]);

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

  return (
    <div className="space-y-4">
      <div className="flex justify-end">
        <ExportButton options={[{ label: "Export CSV", url: "/api/content-requests/export", filename: "content-requests.csv" }]} />
      </div>
      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Topic</TableHead>
              <TableHead>User</TableHead>
              <TableHead>Type</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Created</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {items.map((r) => (
              <TableRow key={r.id}>
                <TableCell className="font-medium max-w-xs truncate">{r.topic}</TableCell>
                <TableCell>#{r.user_id}</TableCell>
                <TableCell>{formatLabel(r.content_type)}</TableCell>
                <TableCell><Badge>{formatLabel(r.status)}</Badge></TableCell>
                <TableCell>{formatDate(r.created_at)}</TableCell>
                <TableCell className="text-right space-x-1">
                  <Button size="icon" variant="ghost" asChild>
                    <Link href={`/admin/content-requests/${r.id}`}><Eye className="h-4 w-4" /></Link>
                  </Button>
                  <Button size="icon" variant="ghost" onClick={() => setDeleteId(r.id)}>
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
          <DialogHeader><DialogTitle>Delete request?</DialogTitle></DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDeleteId(null)}>Cancel</Button>
            <Button variant="destructive" onClick={handleDelete}>Delete</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

export function AdminContentRequestDetailView({ id }: { id: number }) {
  const [request, setRequest] = useState<ContentRequest | null>(null);
  useEffect(() => {
    getContentRequest(id).then(setRequest).catch((e) => toast.error(getApiErrorMessage(e)));
  }, [id]);
  if (!request) return <p className="text-muted-foreground">Loading…</p>;
  return (
    <div className="space-y-4">
      <h2 className="text-xl font-bold">{request.topic}</h2>
      <p className="text-muted-foreground">{formatLabel(request.content_type)} · User #{request.user_id}</p>
      <div className="grid gap-4 lg:grid-cols-2">
        {request.content_items?.map((item) => (
          <div key={item.id} className="rounded-lg border p-4">
            <p className="font-medium">Platform #{item.platform_id} · v{item.version}</p>
            <Badge className="mt-2">{formatLabel(item.status)}</Badge>
            <p className="mt-2 text-sm whitespace-pre-wrap">{item.body}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export function AdminContentRequestCreateView() {
  return <p className="text-muted-foreground">Content requests are created by creators via Generate or CSV import.</p>;
}

export function AdminContentRequestEditView({ id }: { id: number }) {
  return <AdminContentRequestDetailView id={id} />;
}
