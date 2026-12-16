// No verificado por humano
import type { ProductApi, ProductCreate, ProductUpdate } from "@shared/catalog/product.schema";
import { baseApi } from "@/shared/api/baseApi";
import { onMutationDone, upsertById } from "@/shared/api/mutations";
import { isApiError } from "@/shared/api/apiError";
import { toast } from "@/shared/feedback/toast/toast";

type SaveLifecycle = {
    dispatch: (action: unknown) => unknown;
    queryFulfilled: Promise<{ data: ProductApi }>;
};

const saveProduct = (api: SaveLifecycle, notify: () => void) =>
    onMutationDone(
        api,
        (product) => {
            api.dispatch(
                productsApi.util.updateQueryData("getProducts", undefined, (list) => upsertById(list, product))
            );
            notify();
        },
        (error) => {
            if (isApiError(error) && error.status === 409) api.dispatch(productsApi.util.invalidateTags(["Products"]));
        }
    );

const productsApi = baseApi.injectEndpoints({
    endpoints: (build) => ({
        getProducts: build.query<ProductApi[], void>({
            query: () => ({ url: "/products" }),
            providesTags: ["Products"]
        }),
        createProduct: build.mutation<ProductApi, ProductCreate>({
            query: (body) => ({ url: "/products", method: "POST", body }),
            onQueryStarted: (_body, api) => saveProduct(api, () => toast.success("Producto creado"))
        }),
        updateProduct: build.mutation<ProductApi, { id: string; body: ProductUpdate }>({
            query: ({ id, body }) => ({ url: `/products/${id}`, method: "PUT", body }),
            onQueryStarted: (_args, api) => saveProduct(api, () => toast.success("Cambios guardados"))
        }),
        deactivateProduct: build.mutation<ProductApi, string>({
            query: (id) => ({ url: `/products/${id}`, method: "DELETE" }),
            onQueryStarted: (_id, api) => saveProduct(api, () => toast.info("Producto desactivado"))
        })
    })
});

export const { useGetProductsQuery, useCreateProductMutation, useUpdateProductMutation, useDeactivateProductMutation } =
    productsApi;
