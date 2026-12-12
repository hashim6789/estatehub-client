"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/src/providers/AuthProvider";
import { AUTH_MESSAGES, ROUTES } from "@/src/constants";
import { ApiError, toast } from "@/src/configs";
import type { LoginFormData } from "@/src/validations/auth/login.schema";

export function useLoginForm() {
  const router = useRouter();
  const { user, isLoading, login } = useAuth();
  const [serverError, setServerError] = useState<string | null>(null);

  useEffect(() => {
    if (!isLoading && user) router.replace(ROUTES.DASHBOARD);
  }, [isLoading, user, router]);

  const onSubmit = async (data: LoginFormData) => {
    setServerError(null);
    try {
      await login(data);
      toast.success(AUTH_MESSAGES.LOGIN_SUCCESS);
      router.push(ROUTES.DASHBOARD);
      router.refresh();
    } catch (err) {
      const message = err instanceof ApiError ? err.message : AUTH_MESSAGES.LOGIN_FAILED;
      setServerError(message);
      toast.error(message);
    }
  };

  return { serverError, onSubmit };
}
