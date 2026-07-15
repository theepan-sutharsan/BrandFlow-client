"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { Skeleton } from "@/components/ui/skeleton";
import { getDashboardPath, useAuth } from "@/providers/auth-provider";
import type { UserRole } from "@/types/user";

interface AuthenticatedRouteProps {
  children: React.ReactNode;
  allowedRoles?: UserRole[];
}

export function AuthenticatedRoute({ children, allowedRoles }: AuthenticatedRouteProps) {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (loading) return;
    if (!user) {
      router.replace("/auth/login");
      return;
    }
    if (allowedRoles && !allowedRoles.includes(user.role)) {
      router.replace(getDashboardPath(user.role));
    }
  }, [user, loading, allowedRoles, router]);

  if (loading) {
    return (
      <div className="space-y-4 p-8">
        <Skeleton className="h-8 w-48" />
        <Skeleton className="h-32 w-full" />
      </div>
    );
  }

  if (!user || (allowedRoles && !allowedRoles.includes(user.role))) {
    return null;
  }

  return <>{children}</>;
}

export function GuestRoute({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (loading) return;
    if (user) {
      router.replace(getDashboardPath(user.role));
    }
  }, [user, loading, router]);

  if (loading) return null;
  if (user) return null;
  return <>{children}</>;
}
