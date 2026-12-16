// No verificado por humano
import { DollarSign } from "lucide-react";
import { Controller, useFormContext, useWatch } from "react-hook-form";
import type { ProductForm } from "./productFormState";
import { EditorSection } from "./EditorSection";
import { Field } from "@/shared/ui/Field";
import { Input } from "@/shared/ui/Input";
import { Toggle } from "@/shared/ui/Toggle";

export const SellSection = () => {
    const {
        register,
        control,
        formState: { errors }
    } = useFormContext<ProductForm>();
    const weighable = useWatch({ control, name: "weighable" });

    return (
        <EditorSection icon={DollarSign} title="Venta">
            <Field label={weighable ? "Precio por kg" : "Precio de venta"} error={errors.salePrice?.message}>
                <Input {...register("salePrice")} inputMode="decimal" icon="$" invalid={Boolean(errors.salePrice)} />
            </Field>
            <Controller
                control={control}
                name="weighable"
                render={({ field }) => (
                    <Toggle
                        checked={field.value}
                        onChange={field.onChange}
                        label="Producto pesable"
                        description="Se vende por kilo: la caja pide el peso al agregarlo"
                    />
                )}
            />
        </EditorSection>
    );
};
