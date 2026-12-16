import type { Login, User } from "@shared/auth/auth.schema";
import { baseApi } from "@/shared/api/baseApi";

const authApi = baseApi.injectEndpoints({
    endpoints: (build) => ({
        login: build.mutation<{ token: string; user: User }, Login>({
            query: (body) => ({ url: "/auth/login", method: "POST", body })
        })
    })
});

export const { useLoginMutation } = authApi;
