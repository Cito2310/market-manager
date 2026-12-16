import { Eye, EyeOff, KeyRound, Loader2, User } from "lucide-react";
import { Input } from "@/shared/ui/Input";
import { Button } from "@/shared/ui/Button";
import { Field } from "@/shared/ui/Field";
import { useLogin } from "./useLogin";

export const LoginPage = () => {
    const login = useLogin();

    return (
        <div className="relative flex h-full items-center justify-center overflow-hidden bg-primary">
            <div className="pointer-events-none absolute -top-40 left-1/2 size-[520px] -translate-x-1/2 rounded-full bg-accent/20 blur-[120px]" />
            <form
                onSubmit={login.submit}
                className="animate-pop relative flex w-full max-w-sm flex-col gap-6 rounded-xl border border-line bg-secondary p-8 shadow-float"
            >
                <div className="flex flex-col items-center text-center">
                    <h1 className="text-lg font-semibold">Market Manager</h1>
                    <p className="text-xs text-faint">Iniciá sesión para abrir la caja</p>
                </div>

                <div className="flex flex-col gap-4">
                    <Field label="Usuario">
                        <Input
                            icon={<User size={14} />}
                            {...login.register("username")}
                            autoFocus
                            autoComplete="username"
                            placeholder="usuario"
                        />
                    </Field>
                    <Field label="Contraseña">
                        <Input
                            icon={<KeyRound size={14} />}
                            type={login.showPassword ? "text" : "password"}
                            {...login.register("password")}
                            autoComplete="current-password"
                            placeholder="••••••••"
                            suffix={
                                <button type="button" onClick={login.toggleShowPassword} className="hover:text-normal">
                                    {login.showPassword ? <EyeOff size={14} /> : <Eye size={14} />}
                                </button>
                            }
                        />
                    </Field>
                </div>

                {login.error && (
                    <p className="rounded-md border border-danger/30 bg-danger/10 px-3 py-2 text-xs text-danger">
                        {login.error}
                    </p>
                )}

                <Button type="submit" variant="primary" size="lg" disabled={login.pending}>
                    {login.pending && <Loader2 size={16} className="animate-spin" />}
                    Ingresar
                </Button>
            </form>
        </div>
    );
};
