import { useMemo } from "react";
import { useProducts } from "./products/useProducts";
import { useBrands } from "./brands/useBrands";
import { useCategories } from "./categories/useCategories";

export const useCatalogSidebar = () => {
    const { products } = useProducts();
    const { brands } = useBrands();
    const { categories } = useCategories();

    const productCount = useMemo(() => products.filter((product) => product.active).length, [products]);

    return { productCount, brandCount: brands.length, categoryCount: categories.length };
};
