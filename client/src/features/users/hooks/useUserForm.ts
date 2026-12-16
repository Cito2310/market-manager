// No verificado por humano
import { useForm } from "react-hook-form";
import type { z } from "zod";
import { registerUserSchema } from "@shared/auth/auth.schema";
import type { RegisterUser } from "@shared/auth/auth.schema";
import { useRegisterUserMutation } from "../usersApi";
import { zodResolver } from "@/shared/lib/zodResolver";
import { onSuccess } from "@/shared/api/mutations";

type UserFormValues = z.input<typeof registerUserSchema>;

const EMPTY: UserFormValues = { username: "", name: "", password: "", role: "cashier" };

export const useUserForm = () => {
    const form = useForm<UserFormValues, unknown, RegisterUser>({
        defaultValues: EMPTY,
        resolver: zodResolver<UserFormValues, RegisterUser>(() => registerUserSchema)
    });
    const [registerUser, { isLoading }] = useRegisterUserMutation();

    return {
        register: form.register,
        errors: form.formState.errors,
        pending: isLoading,
        submit: form.handleSubmit((body) => onSuccess(registerUser(body), () => form.reset(EMPTY)))
    };
};
