// No verificado por humano
import { createPortal } from "react-dom";
import { ReportLine } from "@/features/shifts/print/ReportLine";
import { BALANCE_META, balanceStatus, describeAge } from "../domain/standing";
import { useAppSelector } from "@/shared/store/hooks";
import { formatDate, formatDateTime, formatMoney } from "@/shared/lib/format";

const signed = (amount: number) => `${amount > 0 ? "+" : "-"}${formatMoney(Math.abs(amount))}`;

export const AccountStatement = () => {
    const statement = useAppSelector((state) => state.print.statement);
    if (!statement) return null;

    const meta = BALANCE_META[balanceStatus(statement.balance)];

    return createPortal(
        <div
            className="print-only"
            style={{ width: "72mm", fontFamily: "monospace", fontSize: 11, color: "black", padding: 8 }}
        >
            <div style={{ textAlign: "center", marginBottom: 8 }}>
                <strong style={{ fontSize: 14 }}>MARKET MANAGER</strong>
                <div>RESUMEN DE CUENTA CORRIENTE</div>
                <div style={{ textTransform: "uppercase" }}>{statement.customerName}</div>
            </div>
            <hr />
            {statement.omitted > 0 && <div>… {statement.omitted} movimientos anteriores</div>}
            {statement.lines.map((line, index) => (
                <div key={index} style={{ margin: "3px 0" }}>
                    <div>
                        {formatDate(line.createdAt)} {line.label}
                    </div>
                    <ReportLine label={signed(line.amount)} value={formatMoney(line.balanceAfter)} />
                </div>
            ))}
            <hr />
            <ReportLine label={meta.label.toUpperCase()} value={formatMoney(Math.abs(statement.balance))} bold />
            {statement.debtSince !== undefined && (
                <ReportLine
                    label="Deuda desde"
                    value={`${formatDate(statement.debtSince)} (${describeAge(statement.debtSince)})`}
                />
            )}
            <hr />
            <div style={{ textAlign: "center", marginTop: 8 }}>Impreso {formatDateTime(statement.printedAt)}</div>
        </div>,
        document.body
    );
};
