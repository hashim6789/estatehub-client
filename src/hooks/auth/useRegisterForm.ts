"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/src/providers/AuthProvider";
import { AUTH_MESSAGES, ROUTES } from "@/src/constants";
import { ApiError } from "@/src/configs";
import type { RegisterFormData } from "@/src/validations/auth/register.schema";

export function useRegisterForm() {
  const router = useRouter();
  const { user, isLoading, register: registerUser } = useAuth();
  const [serverError, setServerError] = useState<string | null>(null);

  useEffect(() => {
    if (!isLoading && user) router.replace(ROUTES.DASHBOARD);
  }, [isLoading, user, router]);

  const onSubmit = async (data: RegisterFormData) => {
    setServerError(null);
    try {
      await registerUser(data);
      router.push(ROUTES.LOGIN);
    } catch (err) {
      setServerError(err instanceof ApiError ? err.message : AUTH_MESSAGES.REGISTER_FAILED);
    }
  };

  return { serverError, onSubmit };
}
