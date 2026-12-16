import type { FieldErrors, FieldValues, Resolver } from "react-hook-form";
import type { z } from "zod";
import { messageFor } from "./zodErrors";

type ResolverOptions<TValues> = {
    toInput?: (values: TValues) => unknown;
    fieldOf?: (path: PropertyKey[]) => string;
};

export const zodResolver =
    <TValues extends FieldValues, TOutput>(
        getSchema: () => z.ZodType<TOutput>,
        { toInput, fieldOf }: ResolverOptions<TValues> = {}
    ): Resolver<TValues, unknown, TOutput> =>
    (values) => {
        const result = getSchema().safeParse(toInput ? toInput(values) : values);
        if (result.success) return { values: result.data, errors: {} };
        const errors: Record<string, { type: string; message: string }> = {};
        for (const issue of result.error.issues) {
            const field = fieldOf ? fieldOf(issue.path) : issue.path.map(String).join(".");
            if (!errors[field]) errors[field] = { type: issue.code, message: messageFor(issue) };
        }
        return { values: {}, errors: errors as FieldErrors<TValues> };
    };
