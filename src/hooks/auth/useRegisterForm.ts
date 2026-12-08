
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import {
  registerSchema,
  type RegisterFormData,
} from "@/src/validations/auth/register.schema";

export function useRegisterForm() {
  const form = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
  });

  const onSubmit = (data: RegisterFormData) => {
    // Backend registration API will be connected later.
    console.log("Valid registration form:", data);
  };

  return {
    ...form,
    onSubmit: form.handleSubmit(onSubmit),
  };
}
