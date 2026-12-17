// No verificado por humano
import { StickyNote } from "lucide-react";

type ShiftNotesProps = { opening?: string; closing?: string };

const Note = ({ label, text }: { label: string; text: string }) => (
    <div className="flex gap-2 rounded-lg bg-primary-alt p-3 text-[13px]">
        <StickyNote size={14} className="mt-0.5 shrink-0 text-faint" />
        <div className="flex flex-col gap-0.5">
            <span className="text-[11px] text-faint">{label}</span>
            <span className="whitespace-pre-wrap text-muted">{text}</span>
        </div>
    </div>
);

export const ShiftNotes = ({ opening, closing }: ShiftNotesProps) =>
    opening || closing ? (
        <section className="flex flex-col gap-2">
            {opening && <Note label="Nota de apertura" text={opening} />}
            {closing && <Note label="Nota de cierre" text={closing} />}
        </section>
    ) : null;
