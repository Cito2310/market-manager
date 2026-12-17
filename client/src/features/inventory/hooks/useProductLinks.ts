// No verificado por humano
import { useNavigate } from "react-router";

export const useProductLinks = () => {
    const navigate = useNavigate();
    return {
        openProduct: (productId: string) => navigate(`/catalog/products?edit=${productId}`),
        openHistory: (productId: string) => navigate(`/inventory/movements?product=${productId}`)
    };
};
