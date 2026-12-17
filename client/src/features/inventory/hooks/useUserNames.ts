// No verificado por humano
import { useMemo } from "react";
import { useGetUsersQuery } from "@/features/users/usersApi";
import { selectIsAdmin, selectUser } from "@/features/auth/authSlice";
import { useAppSelector } from "@/shared/store/hooks";
import { titleCase } from "@/shared/lib/format";

export const useUserNames = () => {
    const isAdmin = useAppSelector(selectIsAdmin);
    const current = useAppSelector(selectUser);
    const { data: users = [] } = useGetUsersQuery(undefined, { skip: !isAdmin });

    return useMemo(() => {
        const names = new Map(users.map((user) => [user._id, titleCase(user.name)]));
        if (current) names.set(current._id, titleCase(current.name));
        return (id: string) => names.get(id) ?? "Otro usuario";
    }, [users, current]);
};
