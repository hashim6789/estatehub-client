"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/src/providers/AuthProvider";
import { AUTH_MESSAGES, ROUTES } from "@/src/constants";
import { ApiError, toast } from "@/src/configs";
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
      toast.success(AUTH_MESSAGES.REGISTER_SUCCESS);
      router.push(ROUTES.LOGIN);
    } catch (err) {
      const message = err instanceof ApiError ? err.message : AUTH_MESSAGES.REGISTER_FAILED;
      setServerError(message);
      toast.error(message);
    }
  };

  return { serverError, onSubmit };
}
