// No verificado por humano
import type { ProductApi } from "@shared/catalog/product.schema";
import { productAdded } from "../sales/salesSlice";
import { weightOpened } from "../weight/weightSlice";
import { useAppDispatch } from "@/shared/store/hooks";

export const useAddProduct = () => {
    const dispatch = useAppDispatch();

    return (product: ProductApi, quantity = 1, weighed = false) => {
        if (product.sell.weighable && !weighed) {
            dispatch(weightOpened(product));
            return;
        }
        dispatch(productAdded({ product, quantity }));
    };
};
