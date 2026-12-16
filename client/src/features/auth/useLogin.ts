import { useState } from "react";
import { useForm } from "react-hook-form";
import { useLoginMutation } from "./authApi";
import { useAppDispatch } from "@/shared/store/hooks";
import { loggedIn } from "./authSlice";
import { errorMessage } from "@/shared/api/apiError";
import { onSuccess } from "@/shared/api/mutations";

type LoginValues = { username: string; password: string };

export const useLogin = () => {
    const form = useForm<LoginValues>({ defaultValues: { username: "", password: "" } });
    const [showPassword, setShowPassword] = useState(false);
    const dispatch = useAppDispatch();

    const [login, { isLoading, error }] = useLoginMutation();

    const submit = form.handleSubmit(({ username, password }) => {
        if (!username.trim() || !password) return;
        onSuccess(login({ username: username.trim().toLowerCase(), password }), (session) =>
            dispatch(loggedIn(session))
        );
    });

    return {
        register: form.register,
        showPassword,
        toggleShowPassword: () => setShowPassword((value) => !value),
        submit,
        pending: isLoading,
        error: error ? errorMessage(error) : null
    };
};
