// No verificado por humano
import type { AccountEntry } from "../domain/accountEntry";
import { entryMeta } from "../domain/entryTypes";
import { Badge } from "@/shared/ui/Badge";

export const EntryTypeBadge = ({ entry }: { entry: Pick<AccountEntry, "type" | "ticketId"> }) => {
    const meta = entryMeta(entry);
    const Icon = meta.icon;
    return (
        <Badge tone={meta.tone}>
            <Icon size={11} /> {meta.label}
        </Badge>
    );
};
