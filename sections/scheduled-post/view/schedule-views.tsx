"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { Eye, Send, X } from "lucide-react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ExportButton } from "@/components/export-button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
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
  cancelScheduledPost,
  dispatchScheduledPost,
  getMyScheduledPosts,
  getScheduledPost,
  updateScheduledPost,
} from "@/services/scheduled-post";
import type { ScheduledPost } from "@/types/scheduled-post";

export function ScheduleListView() {
  const [items, setItems] = useState<ScheduledPost[]>([]);
  const [statusFilter, setStatusFilter] = useState("all");

  const load = useCallback(() => {
    getMyScheduledPosts(statusFilter !== "all" ? { status: statusFilter } : undefined)
      .then(setItems)
      .catch((e) => toast.error(getApiErrorMessage(e)));
  }, [statusFilter]);

  useEffect(() => {
    load();
  }, [load]);

  const handleDispatch = async (id: number) => {
    try {
      await dispatchScheduledPost(id);
      toast.success("Dispatched to n8n");
      load();
    } catch (e) {
      toast.error(getApiErrorMessage(e));
    }
  };

  const handleCancel = async (id: number) => {
    try {
      await cancelScheduledPost(id);
      toast.success("Cancelled");
      load();
    } catch (e) {
      toast.error(getApiErrorMessage(e));
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2 justify-between">
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-40">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All</SelectItem>
            <SelectItem value="queued">Queued</SelectItem>
            <SelectItem value="dispatched">Dispatched</SelectItem>
            <SelectItem value="published">Published</SelectItem>
            <SelectItem value="failed">Failed</SelectItem>
            <SelectItem value="cancelled">Cancelled</SelectItem>
          </SelectContent>
        </Select>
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
              <TableHead>Platform</TableHead>
              <TableHead>Scheduled</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {items.map((p) => (
              <TableRow key={p.id}>
                <TableCell className="font-medium max-w-xs truncate">
                  {p.content_item?.content_request?.topic ?? `Post #${p.id}`}
                </TableCell>
                <TableCell>{p.content_item?.platform?.name ?? "—"}</TableCell>
                <TableCell>{formatDate(p.scheduled_at)}</TableCell>
                <TableCell>
                  <Badge variant={p.status === "published" ? "success" : "secondary"}>
                    {formatLabel(p.status)}
                  </Badge>
                </TableCell>
                <TableCell className="text-right space-x-1">
                  <Button size="icon" variant="ghost" asChild>
                    <Link href={`/schedule/${p.id}`}>
                      <Eye className="h-4 w-4" />
                    </Link>
                  </Button>
                  {p.status === "queued" && (
                    <>
                      <Button size="icon" variant="ghost" onClick={() => handleDispatch(p.id)}>
                        <Send className="h-4 w-4" />
                      </Button>
                      <Button size="icon" variant="ghost" onClick={() => handleCancel(p.id)}>
                        <X className="h-4 w-4" />
                      </Button>
                    </>
                  )}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}

export function ScheduleDetailView({ id }: { id: number }) {
  const [post, setPost] = useState<ScheduledPost | null>(null);
  const [scheduledAt, setScheduledAt] = useState("");

  const reload = useCallback(() => {
    getScheduledPost(id)
      .then((data) => {
        setPost(data);
        if (data.scheduled_at) {
          setScheduledAt(data.scheduled_at.slice(0, 16));
        }
      })
      .catch((e) => toast.error(getApiErrorMessage(e)));
  }, [id]);

  useEffect(() => {
    reload();
  }, [reload]);

  const handleDispatch = async () => {
    try {
      await dispatchScheduledPost(id);
      toast.success("Dispatched");
      reload();
    } catch (e) {
      toast.error(getApiErrorMessage(e));
    }
  };

  const handleCancel = async () => {
    try {
      await cancelScheduledPost(id);
      toast.success("Cancelled");
      reload();
    } catch (e) {
      toast.error(getApiErrorMessage(e));
    }
  };

  const handleReschedule = async () => {
    if (!scheduledAt) return;
    try {
      await updateScheduledPost(id, { scheduled_at: new Date(scheduledAt).toISOString() });
      toast.success("Rescheduled");
      reload();
    } catch (e) {
      toast.error(getApiErrorMessage(e));
    }
  };

  if (!post) return <p className="text-muted-foreground">Loading…</p>;

  const item = post.content_item;
  const canManage = post.status === "queued";

  return (
    <div className="max-w-2xl space-y-6">
      <div className="rounded-lg border p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold">
            {item?.content_request?.topic ?? `Scheduled post #${post.id}`}
          </h2>
          <Badge>{formatLabel(post.status)}</Badge>
        </div>
        <p className="text-sm text-muted-foreground">
          Platform: {item?.platform?.name ?? "—"} · Scheduled {formatDate(post.scheduled_at)}
        </p>
        {post.published_url && (
          <a href={post.published_url} target="_blank" rel="noreferrer" className="text-primary hover:underline text-sm">
            {post.published_url}
          </a>
        )}
        {post.error_message && (
          <p className="text-destructive text-sm">{post.error_message}</p>
        )}
        {item && (
          <div className="rounded-md bg-muted p-4 text-sm whitespace-pre-wrap">{item.body}</div>
        )}
        {canManage && (
          <div className="space-y-4 pt-2">
            <div className="space-y-2">
              <Label htmlFor="scheduled_at">Reschedule</Label>
              <div className="flex flex-wrap gap-2">
                <Input
                  id="scheduled_at"
                  type="datetime-local"
                  value={scheduledAt}
                  onChange={(e) => setScheduledAt(e.target.value)}
                  className="max-w-xs"
                />
                <Button variant="outline" onClick={handleReschedule}>
                  Save time
                </Button>
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              <Button onClick={handleDispatch}>
                <Send className="h-4 w-4" />
                Dispatch now
              </Button>
              <Button variant="outline" onClick={handleCancel}>
                <X className="h-4 w-4" />
                Cancel
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
