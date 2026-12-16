// No verificado por humano
import { UserPlus } from "lucide-react";
import { useUserForm } from "../hooks/useUserForm";
import { Field } from "@/shared/ui/Field";
import { Input } from "@/shared/ui/Input";
import { Select } from "@/shared/ui/Select";
import { Button } from "@/shared/ui/Button";

export const UserForm = () => {
    const { register, errors, pending, submit } = useUserForm();

    return (
        <form onSubmit={submit} className="flex flex-col gap-3 rounded-lg border border-line bg-secondary p-4">
            <h3 className="flex items-center gap-2 text-xs font-semibold tracking-wide text-muted uppercase">
                <UserPlus size={14} className="text-accent" /> Nuevo usuario
            </h3>
            <Field label="Usuario" error={errors.username?.message}>
                <Input {...register("username")} invalid={Boolean(errors.username)} />
            </Field>
            <Field label="Nombre" error={errors.name?.message}>
                <Input {...register("name")} invalid={Boolean(errors.name)} />
            </Field>
            <Field label="Contraseña" error={errors.password?.message} hint="Entre 8 y 24 caracteres">
                <Input type="password" {...register("password")} invalid={Boolean(errors.password)} />
            </Field>
            <Field label="Rol">
                <Select
                    {...register("role")}
                    options={[
                        { value: "cashier", label: "Cajero" },
                        { value: "admin", label: "Administrador" }
                    ]}
                />
            </Field>
            <Button type="submit" variant="primary" disabled={pending}>
                Crear usuario
            </Button>
        </form>
    );
};
