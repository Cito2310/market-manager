// No verificado por humano
import { ReactNode } from "react";
import { FilterX, Search } from "lucide-react";
import { StatusFilter } from "./productFilterRules";
import { useBrands } from "../../brands/useBrands";
import { useCategories } from "../../categories/useCategories";
import { Input } from "@/shared/ui/Input";
import { Select } from "@/shared/ui/Select";
import { ComboBox } from "@/shared/ui/ComboBox/ComboBox";
import { Button } from "@/shared/ui/Button";

type ProductFiltersProps = {
    search: string;
    setSearch: (value: string) => void;
    brandId: string;
    setBrandId: (value: string) => void;
    categoryId: string;
    setCategoryId: (value: string) => void;
    status: StatusFilter;
    setStatus: (value: StatusFilter) => void;
    hasFilters: boolean;
    clearFilters: () => void;
    actions?: ReactNode;
};

export const ProductFilters = (props: ProductFiltersProps) => {
    const { options: brandOptions } = useBrands();
    const { options } = useCategories();

    return (
        <header className="flex min-h-14 shrink-0 flex-wrap items-center gap-2 border-b border-line px-5 py-3">
            <Input
                icon={<Search size={14} />}
                value={props.search}
                onChange={(event) => props.setSearch(event.target.value)}
                placeholder="Buscar por nombre, marca o código…"
                className="w-72"
            />
            <ComboBox
                className="w-44"
                value={props.brandId}
                onChange={props.setBrandId}
                searchPlaceholder="Buscar marca…"
                options={[{ value: "", label: "Todas las marcas" }, ...brandOptions]}
            />
            <ComboBox
                className="w-52"
                value={props.categoryId}
                onChange={props.setCategoryId}
                searchPlaceholder="Buscar categoría…"
                options={[{ value: "", label: "Todas las categorías", depth: 0 }, ...options]}
            />
            <Select
                className="w-32"
                value={props.status}
                onChange={(event) => props.setStatus(event.target.value as StatusFilter)}
                options={[
                    { value: "active", label: "Activos" },
                    { value: "inactive", label: "Inactivos" },
                    { value: "all", label: "Todos" }
                ]}
            />
            {props.hasFilters && (
                <Button variant="ghost" onClick={props.clearFilters}>
                    <FilterX size={14} /> Limpiar
                </Button>
            )}
            <div className="flex-1" />
            {props.actions}
        </header>
    );
};
