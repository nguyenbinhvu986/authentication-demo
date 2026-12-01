"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useSelector } from "react-redux";
import { RootState } from "./Store";
import { AppRole } from "../types/User";

interface UseAuthOptions {
  allowedRoles?: AppRole[];
}

export function useAuth({ allowedRoles }: UseAuthOptions = {}) {
  const router = useRouter();
  const user = useSelector((state: RootState) => state.auth.user);

  const allowed = !allowedRoles || (!!user && allowedRoles.includes(user.role));

  useEffect(() => {
    if (!user) router.push("/login");
    else if (!allowed) router.replace("/403");
  }, [user, allowed, router]);

  return { user, allowed };
}
