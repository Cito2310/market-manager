// No verificado por humano
import type { Customer, CustomerCreate, CustomerUpdate } from "@shared/accounts/customer.schema";
import { baseApi } from "@/shared/api/baseApi";
import { onMutationDone, removeById, upsertById } from "@/shared/api/mutations";
import { toast } from "@/shared/feedback/toast/toast";
import { titleCase } from "@/shared/lib/format";

type CustomerUpdateArgs = { id: string; body: CustomerUpdate };

type CustomerLifecycle = { dispatch: (action: unknown) => unknown; queryFulfilled: Promise<{ data: Customer }> };

const saveCustomer = (api: CustomerLifecycle, notify: (customer: Customer) => void) =>
    onMutationDone(api, (customer) => {
        api.dispatch(
            customersApi.util.updateQueryData("getCustomers", undefined, (list) => upsertById(list, customer))
        );
        notify(customer);
    });

export const customersApi = baseApi.injectEndpoints({
    endpoints: (build) => ({
        getCustomers: build.query<Customer[], void>({
            query: () => ({ url: "/customers" }),
            providesTags: ["Customers"]
        }),
        createCustomer: build.mutation<Customer, CustomerCreate>({
            query: (body) => ({ url: "/customers", method: "POST", body }),
            onQueryStarted: (_body, api) =>
                saveCustomer(api, (customer) => toast.success(`Cliente "${titleCase(customer.name)}" creado`))
        }),
        updateCustomer: build.mutation<Customer, CustomerUpdateArgs>({
            query: ({ id, body }) => ({ url: `/customers/${id}`, method: "PUT", body }),
            onQueryStarted: (_args, api) => saveCustomer(api, () => undefined)
        }),
        deleteCustomer: build.mutation<void, string>({
            query: (id) => ({ url: `/customers/${id}`, method: "DELETE" }),
            onQueryStarted: (id, api) =>
                onMutationDone(api, () => {
                    api.dispatch(
                        customersApi.util.updateQueryData("getCustomers", undefined, (list) => removeById(list, id))
                    );
                    toast.info("Cliente eliminado");
                })
        })
    })
});

export const { useGetCustomersQuery, useCreateCustomerMutation, useUpdateCustomerMutation, useDeleteCustomerMutation } =
    customersApi;
