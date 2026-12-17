// No verificado por humano
import type { CustomerAccount, CustomerAccountCreate } from "@shared/accounts/customerAccount.schema";
import { baseApi } from "@/shared/api/baseApi";
import { onMutationDone } from "@/shared/api/mutations";

export const customerAccountsApi = baseApi.injectEndpoints({
    endpoints: (build) => ({
        getCustomerAccounts: build.query<CustomerAccount[], void>({
            query: () => ({ url: "/customer-accounts" }),
            providesTags: ["CustomerAccounts"]
        }),
        createCustomerAccount: build.mutation<CustomerAccount, CustomerAccountCreate>({
            query: (body) => ({ url: "/customer-accounts", method: "POST", body }),
            onQueryStarted: (_body, api) =>
                onMutationDone(api, (entry) =>
                    api.dispatch(
                        customerAccountsApi.util.updateQueryData("getCustomerAccounts", undefined, (list) => {
                            list.unshift(entry);
                        })
                    )
                )
        })
    })
});

export const { useGetCustomerAccountsQuery, useCreateCustomerAccountMutation } = customerAccountsApi;
