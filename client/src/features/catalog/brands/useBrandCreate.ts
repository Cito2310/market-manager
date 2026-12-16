// No verificado por humano
import { useBrands } from "./useBrands";
import { useCreateBrandMutation } from "./brandsApi";
import { onSuccess } from "@/shared/api/mutations";
import { CreateOption, CreateResolver } from "@/shared/ui/ComboBox/useComboBox";
import { normalizeText } from "@/shared/lib/search";
import { titleCase } from "@/shared/lib/format";

export const useBrandCreate = (): CreateResolver => {
    const { brands } = useBrands();
    const [createBrand, { isLoading: creating }] = useCreateBrandMutation();

    return (query: string): CreateOption | null => {
        const name = query.trim();
        if (!name) return null;
        const label = `Añadir marca «${titleCase(name.toLowerCase())}»`;
        const blocked = (hint: string): CreateOption => ({ label, hint, disabled: true, create: () => {} });
        if (brands.some((brand) => normalizeText(brand.name) === normalizeText(name))) return blocked("Ya existe");
        if (name.length < 2) return blocked("Mínimo 2 letras");
        if (name.length > 50) return blocked("Máximo 50 letras");
        if (creating) return blocked("Creando…");

        return {
            label,
            disabled: false,
            create: (done) => onSuccess(createBrand(name), (brand) => done(brand._id))
        };
    };
};
