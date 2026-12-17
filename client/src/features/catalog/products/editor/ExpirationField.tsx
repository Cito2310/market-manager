// No verificado por humano
import { CalendarClock } from "lucide-react";
import { useFormContext, useWatch } from "react-hook-form";
import type { ProductForm } from "./productFormState";
import { daysUntil, describeDays, fromDateInput } from "@/features/inventory/domain/expirations";
import { Field } from "@/shared/ui/Field";
import { Input } from "@/shared/ui/Input";

export const ExpirationField = () => {
    const { register, control } = useFormContext<ProductForm>();
    const expirationDate = useWatch({ control, name: "expirationDate" });

    return (
        <Field
            label="Vencimiento (opcional)"
            hint={expirationDate ? describeDays(daysUntil(fromDateInput(expirationDate) as Date)) : "Dejalo vacío si no vence"}
        >
            <Input type="date" icon={<CalendarClock size={14} />} {...register("expirationDate")} />
        </Field>
    );
};
