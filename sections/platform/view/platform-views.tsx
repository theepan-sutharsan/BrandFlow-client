"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Eye, Pencil, Trash2 } from "lucide-react";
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
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { getApiErrorMessage } from "@/lib/api-client";
import { formatDate } from "@/lib/utils";
import {
  createPlatform,
  deletePlatform,
  getPlatform,
  getPlatforms,
  importPlatformsCsv,
  updatePlatform,
} from "@/services/platform";
import type { Platform } from "@/types/platform";

export function PlatformListView() {
  const [items, setItems] = useState<Platform[]>([]);
  const [deleteId, setDeleteId] = useState<number | null>(null);

  const load = useCallback(() => {
    getPlatforms().then(setItems).catch((e) => toast.error(getApiErrorMessage(e)));
  }, []);

  useEffect(() => { load(); }, [load]);

  const handleDelete = async () => {
    if (!deleteId) return;
    try {
      await deletePlatform(deleteId);
      toast.success("Deleted");
      setDeleteId(null);
      load();
    } catch (e) {
      toast.error(getApiErrorMessage(e));
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex gap-2 justify-end">
        <ImportDialog title="Import platforms" onImport={importPlatformsCsv} onSuccess={load} />
        <ExportButton
          options={[
            { label: "Export CSV", url: "/api/platforms/export", filename: "platforms.csv" },
            { label: "Export PDF", url: "/api/platforms/export?format=pdf", filename: "platforms.pdf" },
          ]}
        />
        <Button asChild><Link href="/admin/platforms/new">New platform</Link></Button>
      </div>
      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Slug</TableHead>
              <TableHead>Max length</TableHead>
              <TableHead>Hashtags</TableHead>
              <TableHead>Active</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {items.map((p) => (
              <TableRow key={p.id}>
                <TableCell className="font-medium">{p.name}</TableCell>
                <TableCell>{p.slug}</TableCell>
                <TableCell>{p.max_length}</TableCell>
                <TableCell>{p.hashtag_limit}</TableCell>
                <TableCell>
                  <Badge variant={p.is_active ? "success" : "secondary"}>
                    {p.is_active ? "Yes" : "No"}
                  </Badge>
                </TableCell>
                <TableCell className="text-right space-x-1">
                  <Button size="icon" variant="ghost" asChild>
                    <Link href={`/admin/platforms/${p.id}`}><Eye className="h-4 w-4" /></Link>
                  </Button>
                  <Button size="icon" variant="ghost" asChild>
                    <Link href={`/admin/platforms/${p.id}/edit`}><Pencil className="h-4 w-4" /></Link>
                  </Button>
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
          <DialogHeader><DialogTitle>Delete platform?</DialogTitle></DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDeleteId(null)}>Cancel</Button>
            <Button variant="destructive" onClick={handleDelete}>Delete</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

export function PlatformProfileView({ id }: { id: number }) {
  const [platform, setPlatform] = useState<Platform | null>(null);
  useEffect(() => {
    getPlatform(id).then(setPlatform).catch((e) => toast.error(getApiErrorMessage(e)));
  }, [id]);
  if (!platform) return <p className="text-muted-foreground">Loading…</p>;
  return (
    <div className="rounded-lg border p-6 max-w-lg space-y-2">
      <h2 className="text-xl font-bold">{platform.name}</h2>
      <p className="text-muted-foreground">Slug: {platform.slug}</p>
      <p>Max length: {platform.max_length}</p>
      <p>Hashtag limit: {platform.hashtag_limit}</p>
      <p>Created {formatDate(platform.created_at)}</p>
    </div>
  );
}

export function PlatformFormView({ platformId }: { platformId?: number }) {
  const router = useRouter();
  const [name, setName] = useState("");
  const [slug, setSlug] = useState("");
  const [maxLength, setMaxLength] = useState(2200);
  const [hashtagLimit, setHashtagLimit] = useState(30);
  const [isActive, setIsActive] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (platformId) {
      getPlatform(platformId).then((p) => {
        setName(p.name);
        setSlug(p.slug);
        setMaxLength(p.max_length);
        setHashtagLimit(p.hashtag_limit);
        setIsActive(p.is_active);
      });
    }
  }, [platformId]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const payload = { name, slug, max_length: maxLength, hashtag_limit: hashtagLimit, is_active: isActive };
      if (platformId) {
        await updatePlatform(platformId, payload);
        toast.success("Updated");
        router.push(`/admin/platforms/${platformId}`);
      } else {
        const res = await createPlatform(payload);
        toast.success("Created");
        router.push(`/admin/platforms/${res.platform.id}`);
      }
    } catch (err) {
      toast.error(getApiErrorMessage(err));
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-md space-y-4">
      <div className="space-y-2"><Label>Name</Label><Input value={name} onChange={(e) => setName(e.target.value)} required /></div>
      <div className="space-y-2"><Label>Slug</Label><Input value={slug} onChange={(e) => setSlug(e.target.value)} required /></div>
      <div className="space-y-2"><Label>Max length</Label><Input type="number" value={maxLength} onChange={(e) => setMaxLength(Number(e.target.value))} /></div>
      <div className="space-y-2"><Label>Hashtag limit</Label><Input type="number" value={hashtagLimit} onChange={(e) => setHashtagLimit(Number(e.target.value))} /></div>
      <label className="flex items-center gap-2"><Checkbox checked={isActive} onCheckedChange={(c) => setIsActive(!!c)} /> Active</label>
      <Button type="submit" disabled={saving}>{saving ? "Saving…" : "Save"}</Button>
    </form>
  );
}
