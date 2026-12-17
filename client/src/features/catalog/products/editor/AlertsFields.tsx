// No verificado por humano
import { Controller, useFormContext, useWatch } from "react-hook-form";
import type { ProductForm } from "./productFormState";
import { Field } from "@/shared/ui/Field";
import { Input } from "@/shared/ui/Input";
import { Toggle } from "@/shared/ui/Toggle";

const THRESHOLDS = [
    { name: "alerts.warning", label: "Atención", dot: "bg-caution" },
    { name: "alerts.low", label: "Bajo", dot: "bg-warn" },
    { name: "alerts.critical", label: "Crítico", dot: "bg-danger" }
] as const;

export const AlertsFields = () => {
    const {
        register,
        control,
        formState: { errors }
    } = useFormContext<ProductForm>();
    const enabled = useWatch({ control, name: "alerts.enabled" });
    const weighable = useWatch({ control, name: "weighable" });

    return (
        <div className="flex flex-col gap-3">
            <Controller
                control={control}
                name="alerts.enabled"
                render={({ field }) => (
                    <Toggle
                        checked={field.value}
                        onChange={field.onChange}
                        label="Alertas de stock"
                        description="Avisa cuando el stock cae por debajo de cada umbral"
                    />
                )}
            />
            {enabled && (
                <div className="flex flex-col gap-1.5">
                    <div className="grid grid-cols-3 gap-2">
                        {THRESHOLDS.map(({ name, label, dot }) => (
                            <Field key={name} label={label}>
                                <Input
                                    {...register(name)}
                                    inputMode="decimal"
                                    placeholder="0"
                                    suffix={weighable ? "kg" : "u"}
                                    invalid={Boolean(errors.alerts)}
                                    icon={<span className={`size-1.5 rounded-full ${dot}`} />}
                                />
                            </Field>
                        ))}
                    </div>
                    <span className={errors.alerts ? "text-[11px] text-danger" : "text-[11px] text-faint"}>
                        {errors.alerts?.message ?? "Debe cumplirse: Atención ≥ Bajo ≥ Crítico"}
                    </span>
                </div>
            )}
        </div>
    );
};
