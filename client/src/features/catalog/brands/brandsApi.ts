// No verificado por humano
import type { Brand } from "@shared/catalog/brand.schema";
import { baseApi } from "@/shared/api/baseApi";
import { onMutationDone, removeById, upsertById } from "@/shared/api/mutations";
import { toast } from "@/shared/feedback/toast/toast";

type Dispatch = (action: unknown) => unknown;

const patchBrands = (dispatch: Dispatch, recipe: (list: Brand[]) => void) =>
    dispatch(brandsApi.util.updateQueryData("getBrands", undefined, recipe));

const brandsApi = baseApi.injectEndpoints({
    endpoints: (build) => ({
        getBrands: build.query<Brand[], void>({ query: () => ({ url: "/brands" }) }),
        createBrand: build.mutation<Brand, string>({
            query: (name) => ({ url: "/brands", method: "POST", body: { name } }),
            onQueryStarted: (_name, api) =>
                onMutationDone(api, (brand) => {
                    patchBrands(api.dispatch, (list) => upsertById(list, brand));
                    toast.success(`Marca "${brand.name}" creada`);
                })
        }),
        updateBrand: build.mutation<Brand, { id: string; name: string }>({
            query: ({ id, name }) => ({ url: `/brands/${id}`, method: "PUT", body: { name } }),
            onQueryStarted: (_args, api) =>
                onMutationDone(api, (brand) => patchBrands(api.dispatch, (list) => upsertById(list, brand)))
        }),
        deleteBrand: build.mutation<void, string>({
            query: (id) => ({ url: `/brands/${id}`, method: "DELETE" }),
            onQueryStarted: (id, api) =>
                onMutationDone(api, () => {
                    patchBrands(api.dispatch, (list) => removeById(list, id));
                    toast.success("Marca eliminada");
                })
        })
    })
});

export const { useGetBrandsQuery, useCreateBrandMutation, useUpdateBrandMutation, useDeleteBrandMutation } = brandsApi;
