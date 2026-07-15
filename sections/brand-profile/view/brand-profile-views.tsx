"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Star, Trash2 } from "lucide-react";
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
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
import { formatDate, formatLabel } from "@/lib/utils";
import {
  createBrandProfile,
  deleteBrandProfile,
  getBrandProfiles,
  importBrandProfilesCsv,
  setDefaultBrandProfile,
} from "@/services/brand-profile";
import type { BrandProfile, BrandTone } from "@/types/brand-profile";
import type { PreferredLanguage } from "@/types/user";

export function BrandProfileListView() {
  const [items, setItems] = useState<BrandProfile[]>([]);
  const [deleteId, setDeleteId] = useState<number | null>(null);

  const load = useCallback(() => {
    getBrandProfiles()
      .then(setItems)
      .catch((e) => toast.error(getApiErrorMessage(e)));
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const handleDelete = async () => {
    if (!deleteId) return;
    try {
      await deleteBrandProfile(deleteId);
      toast.success("Deleted");
      setDeleteId(null);
      load();
    } catch (e) {
      toast.error(getApiErrorMessage(e));
    }
  };

  const handleSetDefault = async (id: number) => {
    try {
      await setDefaultBrandProfile(id);
      toast.success("Set as default");
      load();
    } catch (e) {
      toast.error(getApiErrorMessage(e));
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2 justify-between">
        <div className="flex gap-2">
          <ImportDialog
            title="Import brand profiles"
            onImport={importBrandProfilesCsv}
            onSuccess={load}
          />
          <ExportButton
            options={[
              {
                label: "Export CSV",
                url: "/api/brand-profiles/export",
                filename: "brand-profiles.csv",
              },
            ]}
          />
        </div>
        <Button asChild>
          <Link href="/brand-profiles/new">New profile</Link>
        </Button>
      </div>

      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Tone</TableHead>
              <TableHead>Language</TableHead>
              <TableHead>Default</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {items.map((bp) => (
              <TableRow key={bp.id}>
                <TableCell className="font-medium">{bp.name}</TableCell>
                <TableCell>{formatLabel(bp.tone)}</TableCell>
                <TableCell>{formatLabel(bp.default_language)}</TableCell>
                <TableCell>
                  {bp.is_default ? <Badge variant="success">Default</Badge> : "—"}
                </TableCell>
                <TableCell className="text-right space-x-1">
                  {!bp.is_default && (
                    <Button size="icon" variant="ghost" onClick={() => handleSetDefault(bp.id)}>
                      <Star className="h-4 w-4" />
                    </Button>
                  )}
                  <Button size="icon" variant="ghost" onClick={() => setDeleteId(bp.id)}>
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
            <DialogTitle>Delete brand profile?</DialogTitle>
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

export function BrandProfileFormView() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [tone, setTone] = useState<BrandTone>("casual");
  const [defaultLanguage, setDefaultLanguage] = useState<PreferredLanguage>("english");
  const [description, setDescription] = useState("");
  const [sampleText, setSampleText] = useState("");
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await createBrandProfile({
        name,
        tone,
        default_language: defaultLanguage,
        description,
        sample_text: sampleText,
      });
      toast.success("Brand profile created");
      router.push("/brand-profiles");
    } catch (err) {
      toast.error(getApiErrorMessage(err));
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-lg space-y-4">
      <div className="space-y-2">
        <Label htmlFor="name">Name</Label>
        <Input id="name" value={name} onChange={(e) => setName(e.target.value)} required />
      </div>
      <div className="space-y-2">
        <Label>Tone</Label>
        <Select value={tone} onValueChange={(v) => setTone(v as BrandTone)}>
          <SelectTrigger><SelectValue /></SelectTrigger>
          <SelectContent>
            {["professional", "casual", "humorous", "inspirational", "persuasive"].map((t) => (
              <SelectItem key={t} value={t}>{formatLabel(t)}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      <div className="space-y-2">
        <Label>Default language</Label>
        <Select value={defaultLanguage} onValueChange={(v) => setDefaultLanguage(v as PreferredLanguage)}>
          <SelectTrigger><SelectValue /></SelectTrigger>
          <SelectContent>
            <SelectItem value="english">English</SelectItem>
            <SelectItem value="tamil">Tamil</SelectItem>
            <SelectItem value="bilingual">Bilingual</SelectItem>
          </SelectContent>
        </Select>
      </div>
      <div className="space-y-2">
        <Label htmlFor="description">Description</Label>
        <Textarea id="description" value={description} onChange={(e) => setDescription(e.target.value)} />
      </div>
      <div className="space-y-2">
        <Label htmlFor="sampleText">Style sample</Label>
        <Textarea id="sampleText" value={sampleText} onChange={(e) => setSampleText(e.target.value)} rows={4} />
      </div>
      <Button type="submit" disabled={saving}>{saving ? "Saving…" : "Create profile"}</Button>
    </form>
  );
}
