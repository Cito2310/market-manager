// No verificado por humano
import type { RegisterUser, User } from "@shared/auth/auth.schema";
import { baseApi } from "@/shared/api/baseApi";
import { onMutationDone, upsertById } from "@/shared/api/mutations";
import { toast } from "@/shared/feedback/toast/toast";

type UserLifecycle = { dispatch: (action: unknown) => unknown; queryFulfilled: Promise<{ data: User }> };

const saveUser = (api: UserLifecycle, notify: (user: User) => void) =>
    onMutationDone(api, (user) => {
        api.dispatch(usersApi.util.updateQueryData("getUsers", undefined, (list) => upsertById(list, user)));
        notify(user);
    });

const usersApi = baseApi.injectEndpoints({
    endpoints: (build) => ({
        getUsers: build.query<User[], void>({ query: () => ({ url: "/auth/users" }) }),
        registerUser: build.mutation<User, RegisterUser>({
            query: (body) => ({ url: "/auth/register", method: "POST", body }),
            onQueryStarted: (_body, api) => saveUser(api, (user) => toast.success(`Usuario "${user.username}" creado`))
        }),
        deactivateUser: build.mutation<User, string>({
            query: (id) => ({ url: `/auth/users/${id}`, method: "DELETE" }),
            onQueryStarted: (_id, api) => saveUser(api, (user) => toast.info(`Usuario "${user.username}" desactivado`))
        })
    })
});

export const { useGetUsersQuery, useRegisterUserMutation, useDeactivateUserMutation } = usersApi;
