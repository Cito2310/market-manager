// No verificado por humano
import { useGetCustomersQuery, useCreateCustomerMutation } from "../api/customersApi";
import { onSuccess } from "@/shared/api/mutations";
import { CreateOption, CreateResolver } from "@/shared/ui/ComboBox/useComboBox";
import { normalizeText } from "@/shared/lib/search";
import { titleCase } from "@/shared/lib/format";

export const useCustomerCreate = (): CreateResolver => {
    const { data: customers = [] } = useGetCustomersQuery();
    const [createCustomer, { isLoading: creating }] = useCreateCustomerMutation();

    return (query: string): CreateOption | null => {
        const name = query.trim().replace(/\s+/g, " ");
        if (!name) return null;
        const label = `Nuevo cliente «${titleCase(name.toLowerCase())}»`;
        const blocked = (hint: string): CreateOption => ({ label, hint, disabled: true, create: () => {} });
        const existing = customers.find((customer) => normalizeText(customer.name) === normalizeText(name));
        if (existing) return blocked(existing.active ? "Ya existe" : "Ya existe pero está desactivado");
        if (name.length < 2) return blocked("Mínimo 2 letras");
        if (name.length > 50) return blocked("Máximo 50 letras");
        if (creating) return blocked("Creando…");

        return {
            label,
            hint: "Requiere conexión con el servidor",
            disabled: false,
            create: (done) => onSuccess(createCustomer({ name }), (customer) => done(customer._id))
        };
    };
};
