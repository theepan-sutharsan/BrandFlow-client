"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Download, Eye, Trash2 } from "lucide-react";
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
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { getApiErrorMessage } from "@/lib/api-client";
import { downloadBlob } from "@/lib/download";
import { formatDate, formatLabel } from "@/lib/utils";
import {
  archiveCampaign,
  createCampaign,
  deleteCampaign,
  getCampaign,
  getCampaigns,
  updateCampaign,
} from "@/services/campaign";
import type { Campaign } from "@/types/campaign";

export function CampaignListView() {
  const [items, setItems] = useState<Campaign[]>([]);
  const [deleteId, setDeleteId] = useState<number | null>(null);

  const load = useCallback(() => {
    getCampaigns()
      .then(setItems)
      .catch((e) => toast.error(getApiErrorMessage(e)));
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const handleArchive = async (id: number) => {
    try {
      await archiveCampaign(id);
      toast.success("Campaign archived");
      load();
    } catch (e) {
      toast.error(getApiErrorMessage(e));
    }
  };

  const handleDelete = async () => {
    if (!deleteId) return;
    try {
      await deleteCampaign(deleteId);
      toast.success("Campaign deleted");
      setDeleteId(null);
      load();
    } catch (e) {
      toast.error(getApiErrorMessage(e));
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-end">
        <Button asChild>
          <Link href="/campaigns/new">New campaign</Link>
        </Button>
      </div>
      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Created</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {items.map((c) => (
              <TableRow key={c.id}>
                <TableCell className="font-medium">{c.name}</TableCell>
                <TableCell>
                  <Badge variant={c.status === "active" ? "success" : "secondary"}>
                    {formatLabel(c.status)}
                  </Badge>
                </TableCell>
                <TableCell>{formatDate(c.created_at)}</TableCell>
                <TableCell className="text-right space-x-1">
                  <Button size="icon" variant="ghost" asChild>
                    <Link href={`/campaigns/${c.id}`}>
                      <Eye className="h-4 w-4" />
                    </Link>
                  </Button>
                  {c.status === "active" && (
                    <Button size="sm" variant="outline" onClick={() => handleArchive(c.id)}>
                      Archive
                    </Button>
                  )}
                  <Button size="icon" variant="ghost" onClick={() => setDeleteId(c.id)}>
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
            <DialogTitle>Delete campaign?</DialogTitle>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDeleteId(null)}>Cancel</Button>
            <Button variant="destructive" onClick={handleDelete}>Delete</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

export function CampaignDetailView({ id }: { id: number }) {
  const [campaign, setCampaign] = useState<Campaign | null>(null);

  useEffect(() => {
    getCampaign(id)
      .then(setCampaign)
      .catch((e) => toast.error(getApiErrorMessage(e)));
  }, [id]);

  const handlePdf = async () => {
    try {
      await downloadBlob(`/api/campaigns/${id}/pdf`, `campaign-${id}.pdf`);
      toast.success("PDF downloaded");
    } catch (e) {
      toast.error(getApiErrorMessage(e));
    }
  };

  if (!campaign) return <p className="text-muted-foreground">Loading…</p>;

  return (
    <div className="space-y-4 max-w-2xl">
      <div className="flex gap-2 justify-end">
        <Button variant="outline" size="sm" onClick={handlePdf}>
          <Download className="h-4 w-4" />
          Export PDF
        </Button>
      </div>
      <div className="rounded-lg border p-6 space-y-2">
        <h2 className="text-2xl font-bold">{campaign.name}</h2>
        <Badge>{formatLabel(campaign.status)}</Badge>
        {campaign.description && (
          <p className="text-muted-foreground mt-4">{campaign.description}</p>
        )}
        <p className="text-sm text-muted-foreground">Created {formatDate(campaign.created_at)}</p>
      </div>
    </div>
  );
}

export function CampaignFormView({ campaignId }: { campaignId?: number }) {
  const router = useRouter();
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (campaignId) {
      getCampaign(campaignId).then((c) => {
        setName(c.name);
        setDescription(c.description ?? "");
      });
    }
  }, [campaignId]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      if (campaignId) {
        await updateCampaign(campaignId, { name, description });
        toast.success("Updated");
        router.push(`/campaigns/${campaignId}`);
      } else {
        const res = await createCampaign({ name, description });
        toast.success("Created");
        router.push(`/campaigns/${res.campaign.id}`);
      }
    } catch (err) {
      toast.error(getApiErrorMessage(err));
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-md space-y-4">
      <div className="space-y-2">
        <Label htmlFor="name">Name</Label>
        <Input id="name" value={name} onChange={(e) => setName(e.target.value)} required />
      </div>
      <div className="space-y-2">
        <Label htmlFor="description">Description</Label>
        <Textarea id="description" value={description} onChange={(e) => setDescription(e.target.value)} />
      </div>
      <Button type="submit" disabled={saving}>{saving ? "Saving…" : "Save"}</Button>
    </form>
  );
}
