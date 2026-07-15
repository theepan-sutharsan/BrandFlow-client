"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { Eye, Pencil, Send, Trash2 } from "lucide-react";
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
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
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
  deleteScheduledPost,
  dispatchScheduledPost,
  getScheduledPost,
  getScheduledPosts,
  updateScheduledPost,
} from "@/services/scheduled-post";
import type { ScheduledPost } from "@/types/scheduled-post";

export function AdminScheduledPostListView() {
  const [items, setItems] = useState<ScheduledPost[]>([]);
  const [deleteId, setDeleteId] = useState<number | null>(null);

  const load = useCallback(() => {
    getScheduledPosts().then(setItems).catch((e) => toast.error(getApiErrorMessage(e)));
  }, []);

  useEffect(() => { load(); }, [load]);

  const handleDelete = async () => {
    if (!deleteId) return;
    try {
      await deleteScheduledPost(deleteId);
      toast.success("Deleted");
      setDeleteId(null);
      load();
    } catch (e) {
      toast.error(getApiErrorMessage(e));
    }
  };

  const handleDispatch = async (id: number) => {
    try {
      await dispatchScheduledPost(id);
      toast.success("Dispatched");
      load();
    } catch (e) {
      toast.error(getApiErrorMessage(e));
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex gap-2 justify-end">
        <ExportButton
          options={[
            { label: "Export CSV", url: "/api/scheduled-posts/export", filename: "scheduled-posts.csv" },
            { label: "Export PDF", url: "/api/scheduled-posts/export?format=pdf", filename: "calendar.pdf" },
          ]}
        />
      </div>
      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Topic</TableHead>
              <TableHead>Scheduled</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {items.map((p) => (
              <TableRow key={p.id}>
                <TableCell className="font-medium">
                  {p.content_item?.content_request?.topic ?? `#${p.id}`}
                </TableCell>
                <TableCell>{formatDate(p.scheduled_at)}</TableCell>
                <TableCell><Badge>{formatLabel(p.status)}</Badge></TableCell>
                <TableCell className="text-right space-x-1">
                  <Button size="icon" variant="ghost" asChild>
                    <Link href={`/admin/scheduled-posts/${p.id}`}><Eye className="h-4 w-4" /></Link>
                  </Button>
                  <Button size="icon" variant="ghost" asChild>
                    <Link href={`/admin/scheduled-posts/${p.id}/edit`}><Pencil className="h-4 w-4" /></Link>
                  </Button>
                  {(p.status === "queued" || p.status === "dispatched") && (
                    <Button size="icon" variant="ghost" onClick={() => handleDispatch(p.id)}>
                      <Send className="h-4 w-4" />
                    </Button>
                  )}
                  <Button size="icon" variant="ghost" onClick={() => setDeleteId(p.id)}>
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
          <DialogHeader><DialogTitle>Delete scheduled post?</DialogTitle></DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDeleteId(null)}>Cancel</Button>
            <Button variant="destructive" onClick={handleDelete}>Delete</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

export function AdminScheduledPostDetailView({ id }: { id: number }) {
  const [post, setPost] = useState<ScheduledPost | null>(null);
  useEffect(() => {
    getScheduledPost(id).then(setPost).catch((e) => toast.error(getApiErrorMessage(e)));
  }, [id]);
  if (!post) return <p className="text-muted-foreground">Loading…</p>;
  return (
    <div className="rounded-lg border p-6 max-w-2xl space-y-2">
      <h2 className="text-xl font-bold">
        {post.content_item?.content_request?.topic ?? `Post #${post.id}`}
      </h2>
      <Badge>{formatLabel(post.status)}</Badge>
      <p className="text-sm text-muted-foreground">Scheduled {formatDate(post.scheduled_at)}</p>
      {post.published_url && (
        <a href={post.published_url} target="_blank" rel="noreferrer" className="text-primary text-sm">{post.published_url}</a>
      )}
    </div>
  );
}

export function AdminScheduledPostCreateView() {
  return <p className="text-muted-foreground">Scheduled posts are created by creators when they schedule approved content variants.</p>;
}

export function AdminScheduledPostEditView({ id }: { id: number }) {
  const [scheduledAt, setScheduledAt] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    getScheduledPost(id).then((p) => {
      if (p.scheduled_at) {
        const d = new Date(p.scheduled_at);
        setScheduledAt(d.toISOString().slice(0, 16));
      }
    });
  }, [id]);

  const handleSave = async () => {
    setSaving(true);
    try {
      await updateScheduledPost(id, { scheduled_at: new Date(scheduledAt).toISOString() });
      toast.success("Rescheduled");
    } catch (e) {
      toast.error(getApiErrorMessage(e));
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="max-w-md space-y-4">
      <div className="space-y-2">
        <Label>Scheduled at</Label>
        <Input type="datetime-local" value={scheduledAt} onChange={(e) => setScheduledAt(e.target.value)} />
      </div>
      <Button onClick={handleSave} disabled={saving}>{saving ? "Saving…" : "Save"}</Button>
    </div>
  );
}
