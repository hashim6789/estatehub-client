import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/src/providers/AuthProvider";
import { ApiError } from "@/src/services/api/client";
import { AUTH_MESSAGES } from "@/src/constants";
import { loginSchema, type LoginFormData } from "@/src/validations/auth/login.schema";

export function useLoginForm() {
  const router = useRouter();
  const { login } = useAuth();
  const [serverError, setServerError] = useState<string | null>(null);

  const form = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
  });

  const onSubmit = form.handleSubmit(async (data) => {
    setServerError(null);
    try {
      await login(data);
      router.push("/dashboard");
      router.refresh();
    } catch (err) {
      setServerError(err instanceof ApiError ? err.message : AUTH_MESSAGES.LOGIN_FAILED);
    }
  });

  return { ...form, onSubmit, serverError };
}
