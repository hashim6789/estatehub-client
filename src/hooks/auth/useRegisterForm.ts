import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/src/providers/AuthProvider";
import { ApiError } from "@/src/services/api/client";
import { AUTH_MESSAGES } from "@/src/constants";
import { registerSchema, type RegisterFormData } from "@/src/validations/auth/register.schema";

export function useRegisterForm() {
  const router = useRouter();
  const { register: registerUser } = useAuth();
  const [serverError, setServerError] = useState<string | null>(null);

  const form = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
    defaultValues: { name: "", email: "", password: "", confirmPassword: "" },
  });

  const onSubmit = form.handleSubmit(async (data) => {
    setServerError(null);
    try {
      await registerUser(data);
      router.push("/login");
    } catch (err) {
      setServerError(err instanceof ApiError ? err.message : AUTH_MESSAGES.REGISTER_FAILED);
    }
  });

  return { ...form, onSubmit, serverError };
}
