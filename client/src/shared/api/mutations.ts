// No verificado por humano
import { errorMessage, rejectionError } from "./apiError";
import { toast } from "@/shared/feedback/toast/toast";

type WithId = { _id: string };

type Lifecycle<T> = { queryFulfilled: Promise<{ data: T }> };

type Unwrappable<T> = { unwrap: () => Promise<T> };

export const upsertById = <T extends WithId>(list: T[], item: T) => {
    const index = list.findIndex((current) => current._id === item._id);
    if (index === -1) list.push(item);
    else list[index] = item;
};

export const removeById = <T extends WithId>(list: T[], id: string) => {
    const index = list.findIndex((current) => current._id === id);
    if (index !== -1) list.splice(index, 1);
};

export const onMutationDone = async <T>(
    { queryFulfilled }: Lifecycle<T>,
    onDone: (data: T) => void,
    onError?: (error: unknown) => void
) => {
    try {
        const { data } = await queryFulfilled;
        onDone(data);
    } catch (rejection) {
        const error = rejectionError(rejection);
        toast.error(errorMessage(error));
        onError?.(error);
    }
};

export const onSuccess = <T>(request: Unwrappable<T>, callback: (value: T) => void) =>
    request.unwrap().then(callback, () => undefined);
