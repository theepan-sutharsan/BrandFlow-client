"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Download, Sparkles } from "lucide-react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ExportButton } from "@/components/export-button";
import { Skeleton } from "@/components/ui/skeleton";
import { downloadBlob } from "@/lib/download";
import { getApiErrorMessage } from "@/lib/api-client";
import { formatDate, formatLabel } from "@/lib/utils";
import { getDashboard } from "@/services/dashboard";
import type { Dashboard } from "@/types/dashboard";

export function CreatorDashboardView() {
  const [data, setData] = useState<Dashboard | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getDashboard()
      .then(setData)
      .catch((e) => toast.error(getApiErrorMessage(e)))
      .finally(() => setLoading(false));
  }, []);

  const handlePdf = async () => {
    try {
      await downloadBlob("/api/me/dashboard/pdf", "dashboard-summary.pdf");
      toast.success("Dashboard PDF downloaded");
    } catch (e) {
      toast.error(getApiErrorMessage(e));
    }
  };

  if (loading) {
    return (
      <div className="grid gap-4 md:grid-cols-4">
        {[1, 2, 3, 4].map((i) => (
          <Skeleton key={i} className="h-24" />
        ))}
      </div>
    );
  }

  if (!data) return null;

  const { counts, recent_requests, upcoming_posts, published_posts } = data;

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap gap-2 justify-end">
        <Button variant="outline" size="sm" onClick={handlePdf}>
          <Download className="h-4 w-4" />
          Export PDF
        </Button>
        <Button asChild size="sm">
          <Link href="/generate">
            <Sparkles className="h-4 w-4" />
            Generate
          </Link>
        </Button>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Total Requests</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold">{counts.total_requests}</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Upcoming Posts</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold">{counts.upcoming_posts}</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Published</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold">{counts.published_posts}</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Items by Status</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-wrap gap-2">
            {Object.entries(counts.items_by_status).map(([k, v]) => (
              <Badge key={k} variant="secondary">
                {formatLabel(k)}: {v}
              </Badge>
            ))}
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Recent Generations</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {recent_requests.length === 0 && (
              <p className="text-sm text-muted-foreground">No generations yet.</p>
            )}
            {recent_requests.map((r) => (
              <Link
                key={r.id}
                href={`/content/${r.id}`}
                className="flex items-center justify-between rounded-md border p-3 hover:bg-muted/50"
              >
                <div>
                  <p className="font-medium">{r.topic}</p>
                  <p className="text-xs text-muted-foreground">{formatDate(r.created_at)}</p>
                </div>
                <Badge>{formatLabel(r.status)}</Badge>
              </Link>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Upcoming Schedule</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {upcoming_posts.length === 0 && (
              <p className="text-sm text-muted-foreground">Nothing scheduled.</p>
            )}
            {upcoming_posts.map((p) => (
              <Link
                key={p.id}
                href={`/schedule/${p.id}`}
                className="flex items-center justify-between rounded-md border p-3 hover:bg-muted/50"
              >
                <div>
                  <p className="font-medium">
                    {p.content_item?.content_request?.topic ?? `Post #${p.id}`}
                  </p>
                  <p className="text-xs text-muted-foreground">{formatDate(p.scheduled_at)}</p>
                </div>
                <Badge variant="warning">{formatLabel(p.status)}</Badge>
              </Link>
            ))}
          </CardContent>
        </Card>
      </div>

      {published_posts.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Recently Published</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {published_posts.map((p) => (
              <div key={p.id} className="flex items-center justify-between rounded-md border p-3">
                <div>
                  <p className="font-medium">
                    {p.content_item?.content_request?.topic ?? `Post #${p.id}`}
                  </p>
                  {p.published_url && (
                    <a
                      href={p.published_url}
                      target="_blank"
                      rel="noreferrer"
                      className="text-xs text-primary hover:underline"
                    >
                      View post
                    </a>
                  )}
                </div>
                <Badge variant="success">Published</Badge>
              </div>
            ))}
          </CardContent>
        </Card>
      )}
    </div>
  );
}
