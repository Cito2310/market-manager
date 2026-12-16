// No verificado por humano
import { Users } from "lucide-react";
import { useUsers } from "./hooks/useUsers";
import { UserForm } from "./components/UserForm";
import { UserRow } from "./components/UserRow";
import { ViewHeader } from "@/shared/ui/ViewHeader";
import { Spinner } from "@/shared/ui/Spinner";

export const UsersPage = () => {
    const { users, activeCount, isLoading, currentId, deactivate } = useUsers();

    return (
        <div className="flex h-full min-w-0 flex-1 flex-col">
            <ViewHeader
                icon={Users}
                title="Usuarios"
                subtitle={`${activeCount} ${activeCount === 1 ? "activo" : "activos"}`}
            />
            <div className="flex min-h-0 flex-1 gap-4 overflow-y-auto p-4">
                <div className="flex flex-1 flex-col gap-2">
                    {isLoading && <Spinner />}
                    {users.map((user) => (
                        <UserRow
                            key={user._id}
                            user={user}
                            isCurrent={user._id === currentId}
                            onDeactivate={() => deactivate(user._id, user.username)}
                        />
                    ))}
                </div>
                <div className="w-80 shrink-0">
                    <UserForm />
                </div>
            </div>
        </div>
    );
};
