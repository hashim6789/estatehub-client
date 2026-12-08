
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import {
  loginSchema,
  type LoginFormData,
} from "@/src/validations/auth/login.schema";

export function useLoginForm() {
  const form = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSubmit = (data: LoginFormData) => {
    // Login API integration will be added later.
    console.log("Valid login form:", data);
  };

  return {
    ...form,
    onSubmit: form.handleSubmit(onSubmit),
  };
}
