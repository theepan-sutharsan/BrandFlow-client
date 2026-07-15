"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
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
  deleteUser,
  getUser,
  getUsers,
  importUsersCsv,
  patchUserStatus,
  updateUser,
} from "@/services/user";
import type { User } from "@/types/user";

export function UserListView() {
  const [items, setItems] = useState<User[]>([]);
  const [q, setQ] = useState("");
  const [deleteId, setDeleteId] = useState<number | null>(null);

  const load = useCallback(() => {
    getUsers({ q: q || undefined })
      .then(setItems)
      .catch((e) => toast.error(getApiErrorMessage(e)));
  }, [q]);

  useEffect(() => {
    load();
  }, [load]);

  const handleDelete = async () => {
    if (!deleteId) return;
    try {
      await deleteUser(deleteId);
      toast.success("User deleted");
      setDeleteId(null);
      load();
    } catch (e) {
      toast.error(getApiErrorMessage(e));
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2 justify-between">
        <Input
          placeholder="Search users…"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          className="max-w-xs"
        />
        <div className="flex gap-2">
          <ImportDialog title="Import users" onImport={importUsersCsv} onSuccess={load} />
          <ExportButton
            options={[{ label: "Export CSV", url: "/api/users/export", filename: "users.csv" }]}
          />
        </div>
      </div>

      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Email</TableHead>
              <TableHead>Role</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {items.map((u) => (
              <TableRow key={u.id}>
                <TableCell className="font-medium">{u.full_name}</TableCell>
                <TableCell>{u.email}</TableCell>
                <TableCell>{formatLabel(u.role)}</TableCell>
                <TableCell>
                  <Badge variant={u.is_active ? "success" : "destructive"}>
                    {u.is_active ? "Active" : "Inactive"}
                  </Badge>
                </TableCell>
                <TableCell className="text-right space-x-1">
                  <Button size="icon" variant="ghost" asChild>
                    <Link href={`/admin/users/${u.id}`}><Eye className="h-4 w-4" /></Link>
                  </Button>
                  <Button size="icon" variant="ghost" asChild>
                    <Link href={`/admin/users/${u.id}/edit`}><Pencil className="h-4 w-4" /></Link>
                  </Button>
                  <Button size="icon" variant="ghost" onClick={() => setDeleteId(u.id)}>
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
          <DialogHeader><DialogTitle>Delete user?</DialogTitle></DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDeleteId(null)}>Cancel</Button>
            <Button variant="destructive" onClick={handleDelete}>Delete</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

export function UserProfileView({ id }: { id: number }) {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    getUser(id).then(setUser).catch((e) => toast.error(getApiErrorMessage(e)));
  }, [id]);

  if (!user) return <p className="text-muted-foreground">Loading…</p>;

  return (
    <div className="rounded-lg border p-6 max-w-lg space-y-2">
      <h2 className="text-xl font-bold">{user.full_name}</h2>
      <p className="text-muted-foreground">{user.email}</p>
      <Badge>{formatLabel(user.role)}</Badge>
      <p className="text-sm">Language: {formatLabel(user.preferred_language)}</p>
      <p className="text-sm">Joined {formatDate(user.created_at)}</p>
      {user.bio && <p className="mt-4">{user.bio}</p>}
    </div>
  );
}

export function UserEditView({ id }: { id: number }) {
  const [user, setUser] = useState<User | null>(null);
  const [fullName, setFullName] = useState("");
  const [role, setRole] = useState("creator");
  const [isActive, setIsActive] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    getUser(id).then((u) => {
      setUser(u);
      setFullName(u.full_name);
      setRole(u.role);
      setIsActive(u.is_active);
    });
  }, [id]);

  const handleSave = async () => {
    setSaving(true);
    try {
      await updateUser(id, { full_name: fullName, role });
      if (user && user.is_active !== isActive) {
        await patchUserStatus(id, isActive);
      }
      toast.success("User updated");
    } catch (e) {
      toast.error(getApiErrorMessage(e));
    } finally {
      setSaving(false);
    }
  };

  if (!user) return <p className="text-muted-foreground">Loading…</p>;

  return (
    <div className="max-w-md space-y-4">
      <div className="space-y-2">
        <label className="text-sm font-medium">Full name</label>
        <Input value={fullName} onChange={(e) => setFullName(e.target.value)} />
      </div>
      <div className="space-y-2">
        <label className="text-sm font-medium">Role</label>
        <Select value={role} onValueChange={setRole}>
          <SelectTrigger><SelectValue /></SelectTrigger>
          <SelectContent>
            <SelectItem value="creator">Creator</SelectItem>
            <SelectItem value="admin">Admin</SelectItem>
          </SelectContent>
        </Select>
      </div>
      <div className="space-y-2">
        <label className="text-sm font-medium">Status</label>
        <Select value={isActive ? "active" : "inactive"} onValueChange={(v) => setIsActive(v === "active")}>
          <SelectTrigger><SelectValue /></SelectTrigger>
          <SelectContent>
            <SelectItem value="active">Active</SelectItem>
            <SelectItem value="inactive">Inactive</SelectItem>
          </SelectContent>
        </Select>
      </div>
      <Button onClick={handleSave} disabled={saving}>{saving ? "Saving…" : "Save"}</Button>
    </div>
  );
}

export function UserCreateView() {
  return (
    <p className="text-muted-foreground">
      Create users via CSV import or database seed. Use Import CSV on the users list.
    </p>
  );
}
