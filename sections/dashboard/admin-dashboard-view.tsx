"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CreatorDashboardView } from "@/sections/dashboard/creator-dashboard-view";

export function AdminDashboardView() {
  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="pb-2"><CardTitle className="text-sm">Users</CardTitle></CardHeader>
          <CardContent><p className="text-muted-foreground text-sm">Manage creators and admins</p></CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2"><CardTitle className="text-sm">Platforms</CardTitle></CardHeader>
          <CardContent><p className="text-muted-foreground text-sm">Social platform catalog</p></CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2"><CardTitle className="text-sm">Publishing</CardTitle></CardHeader>
          <CardContent><p className="text-muted-foreground text-sm">Monitor scheduled posts & n8n</p></CardContent>
        </Card>
      </div>
      <p className="text-sm text-muted-foreground">
        Use the sidebar to manage users, platforms, content requests, and scheduled posts.
      </p>
    </div>
  );
}
