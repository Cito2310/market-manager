// No verificado por humano
import type { Category, CategoryCreate, CategoryUpdate } from "@shared/catalog/category.schema";
import { baseApi } from "@/shared/api/baseApi";
import { onMutationDone, removeById, upsertById } from "@/shared/api/mutations";
import { toast } from "@/shared/feedback/toast/toast";

type Dispatch = (action: unknown) => unknown;

const patchCategories = (dispatch: Dispatch, recipe: (list: Category[]) => void) =>
    dispatch(categoriesApi.util.updateQueryData("getCategories", undefined, recipe));

const categoriesApi = baseApi.injectEndpoints({
    endpoints: (build) => ({
        getCategories: build.query<Category[], void>({ query: () => ({ url: "/categories" }) }),
        createCategory: build.mutation<Category, CategoryCreate>({
            query: (body) => ({ url: "/categories", method: "POST", body }),
            onQueryStarted: (_body, api) =>
                onMutationDone(api, (category) => patchCategories(api.dispatch, (list) => upsertById(list, category)))
        }),
        updateCategory: build.mutation<Category, { id: string; body: CategoryUpdate }>({
            query: ({ id, body }) => ({ url: `/categories/${id}`, method: "PUT", body }),
            onQueryStarted: (_args, api) =>
                onMutationDone(api, (category) => patchCategories(api.dispatch, (list) => upsertById(list, category)))
        }),
        deleteCategory: build.mutation<void, string>({
            query: (id) => ({ url: `/categories/${id}`, method: "DELETE" }),
            onQueryStarted: (id, api) =>
                onMutationDone(api, () => {
                    patchCategories(api.dispatch, (list) => removeById(list, id));
                    toast.success("Categoría eliminada");
                })
        })
    })
});

export const {
    useGetCategoriesQuery,
    useCreateCategoryMutation,
    useUpdateCategoryMutation,
    useDeleteCategoryMutation
} = categoriesApi;
