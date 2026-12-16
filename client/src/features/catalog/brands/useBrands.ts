// No verificado por humano
import { useMemo } from "react";
import { useGetBrandsQuery } from "./brandsApi";
import { titleCase } from "@/shared/lib/format";

export const useBrands = () => {
    const query = useGetBrandsQuery();
    const brands = useMemo(() => [...(query.data ?? [])].sort((a, b) => a.name.localeCompare(b.name)), [query.data]);
    const byId = useMemo(() => new Map(brands.map((brand) => [brand._id, brand])), [brands]);
    const options = useMemo(
        () => brands.map((brand) => ({ value: brand._id, label: titleCase(brand.name) })),
        [brands]
    );
    return { ...query, brands, byId, options };
};
