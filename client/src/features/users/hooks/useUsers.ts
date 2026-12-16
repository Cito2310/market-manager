// No verificado por humano
import { useDeactivateUserMutation, useGetUsersQuery } from "../usersApi";
import { selectUserId } from "@/features/auth/authSlice";
import { useAppSelector } from "@/shared/store/hooks";
import { confirm } from "@/shared/feedback/confirm/confirm";

export const useUsers = () => {
    const { data: users = [], isLoading } = useGetUsersQuery();
    const [deactivateUser] = useDeactivateUserMutation();
    const currentId = useAppSelector(selectUserId);

    const deactivate = async (id: string, username: string) => {
        const ok = await confirm({
            title: "Desactivar usuario",
            message: `"${username}" no podrá volver a iniciar sesión.`,
            confirmLabel: "Desactivar",
            danger: true
        });
        if (ok) deactivateUser(id);
    };

    return { users, activeCount: users.filter((user) => user.active).length, isLoading, currentId, deactivate };
};
