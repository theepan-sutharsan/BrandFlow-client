"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Check, Download, RefreshCw, Send, X } from "lucide-react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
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
import { Textarea } from "@/components/ui/textarea";
import { getApiErrorMessage } from "@/lib/api-client";
import { formatDate, formatLabel } from "@/lib/utils";
import {
  approveContentItem,
  rejectContentItem,
  updateContentItem,
} from "@/services/content-item";
import {
  getContentRequest,
  regenerateContentRequest,
} from "@/services/content-request";
import { createScheduledPost } from "@/services/scheduled-post";
import type { ContentItem } from "@/types/content-item";
import type { ContentRequest } from "@/types/content-request";

interface ReviewWorkspaceViewProps {
  requestId: number;
}

export function ReviewWorkspaceView({ requestId }: ReviewWorkspaceViewProps) {
  const router = useRouter();
  const [request, setRequest] = useState<ContentRequest | null>(null);
  const [loading, setLoading] = useState(true);
  const [scheduleItem, setScheduleItem] = useState<ContentItem | null>(null);
  const [scheduledAt, setScheduledAt] = useState("");
  const [edits, setEdits] = useState<Record<number, { body: string; hashtags: string }>>({});

  const load = useCallback(() => {
    getContentRequest(requestId)
      .then((r) => {
        setRequest(r);
        const map: Record<number, { body: string; hashtags: string }> = {};
        r.content_items?.forEach((item) => {
          map[item.id] = { body: item.body, hashtags: item.hashtags ?? "" };
        });
        setEdits(map);
      })
      .catch((e) => toast.error(getApiErrorMessage(e)))
      .finally(() => setLoading(false));
  }, [requestId]);

  useEffect(() => {
    load();
  }, [load]);

  const saveEdit = async (itemId: number) => {
    const edit = edits[itemId];
    if (!edit) return;
    try {
      await updateContentItem(itemId, { body: edit.body, hashtags: edit.hashtags });
      toast.success("Saved");
      load();
    } catch (e) {
      toast.error(getApiErrorMessage(e));
    }
  };

  const handleApprove = async (itemId: number) => {
    try {
      await approveContentItem(itemId);
      toast.success("Approved");
      load();
    } catch (e) {
      toast.error(getApiErrorMessage(e));
    }
  };

  const handleReject = async (itemId: number) => {
    try {
      await rejectContentItem(itemId);
      toast.success("Rejected");
      load();
    } catch (e) {
      toast.error(getApiErrorMessage(e));
    }
  };

  const handleRegenerate = async () => {
    try {
      await regenerateContentRequest(requestId);
      toast.success("Regenerated — new versions created");
      load();
    } catch (e) {
      toast.error(getApiErrorMessage(e));
    }
  };

  const handleSchedule = async () => {
    if (!scheduleItem || !scheduledAt) return;
    try {
      const res = await createScheduledPost({
        content_item_id: scheduleItem.id,
        scheduled_at: new Date(scheduledAt).toISOString(),
      });
      toast.success("Scheduled");
      setScheduleItem(null);
      router.push(`/schedule/${res.scheduled_post.id}`);
    } catch (e) {
      toast.error(getApiErrorMessage(e));
    }
  };

  if (loading) return <p className="text-muted-foreground">Loading…</p>;
  if (!request) return <p>Request not found.</p>;

  const latestByPlatform = new Map<number, ContentItem>();
  request.content_items?.forEach((item) => {
    const existing = latestByPlatform.get(item.platform_id);
    if (!existing || item.version > existing.version) {
      latestByPlatform.set(item.platform_id, item);
    }
  });
  const variants = Array.from(latestByPlatform.values());

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-2 justify-between items-start">
        <div>
          <h2 className="text-xl font-semibold">{request.topic}</h2>
          <p className="text-sm text-muted-foreground">
            {formatLabel(request.content_type)} · {formatLabel(request.language)} ·{" "}
            <Badge>{formatLabel(request.status)}</Badge>
          </p>
        </div>
        <div className="flex gap-2">
          <ExportButton
            options={[
              {
                label: "Export PDF",
                url: `/api/content-requests/${requestId}/pdf`,
                filename: `content-request-${requestId}.pdf`,
              },
            ]}
          />
          <Button variant="outline" size="sm" onClick={handleRegenerate}>
            <RefreshCw className="h-4 w-4" />
            Regenerate all
          </Button>
        </div>
      </div>

      {request.error_message && (
        <Card className="border-destructive">
          <CardContent className="pt-6 text-destructive">{request.error_message}</CardContent>
        </Card>
      )}

      <div className="grid gap-4 lg:grid-cols-2">
        {variants.map((item) => (
          <Card key={item.id}>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-base">
                {item.platform?.name ?? `Platform #${item.platform_id}`}
              </CardTitle>
              <div className="flex items-center gap-2">
                <Badge variant="outline">v{item.version}</Badge>
                <Badge
                  variant={
                    item.status === "approved"
                      ? "success"
                      : item.status === "rejected"
                        ? "destructive"
                        : "secondary"
                  }
                >
                  {formatLabel(item.status)}
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="space-y-2">
                <Label>Body</Label>
                <Textarea
                  value={edits[item.id]?.body ?? item.body}
                  onChange={(e) =>
                    setEdits((prev) => ({
                      ...prev,
                      [item.id]: { ...prev[item.id], body: e.target.value },
                    }))
                  }
                  rows={6}
                />
              </div>
              <div className="space-y-2">
                <Label>Hashtags</Label>
                <Input
                  value={edits[item.id]?.hashtags ?? item.hashtags ?? ""}
                  onChange={(e) =>
                    setEdits((prev) => ({
                      ...prev,
                      [item.id]: { ...prev[item.id], hashtags: e.target.value },
                    }))
                  }
                />
              </div>
              <div className="flex flex-wrap gap-2">
                <Button size="sm" variant="outline" onClick={() => saveEdit(item.id)}>
                  Save edits
                </Button>
                <Button size="sm" variant="outline" onClick={() => handleApprove(item.id)}>
                  <Check className="h-4 w-4" />
                  Approve
                </Button>
                <Button size="sm" variant="outline" onClick={() => handleReject(item.id)}>
                  <X className="h-4 w-4" />
                  Reject
                </Button>
                {item.status === "approved" && (
                  <Button size="sm" onClick={() => setScheduleItem(item)}>
                    <Send className="h-4 w-4" />
                    Schedule
                  </Button>
                )}
                <ExportButton
                  options={[
                    {
                      label: "PDF",
                      url: `/api/content-items/${item.id}/pdf`,
                      filename: `content-item-${item.id}.pdf`,
                    },
                  ]}
                />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Dialog open={scheduleItem !== null} onOpenChange={() => setScheduleItem(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Schedule post</DialogTitle>
          </DialogHeader>
          <div className="space-y-2">
            <Label htmlFor="scheduledAt">Publish date & time</Label>
            <Input
              id="scheduledAt"
              type="datetime-local"
              value={scheduledAt}
              onChange={(e) => setScheduledAt(e.target.value)}
            />
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setScheduleItem(null)}>
              Cancel
            </Button>
            <Button onClick={handleSchedule} disabled={!scheduledAt}>
              Schedule
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
