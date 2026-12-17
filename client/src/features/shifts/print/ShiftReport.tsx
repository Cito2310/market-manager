// No verificado por humano
import { createPortal } from "react-dom";
import { ReportLine } from "./ReportLine";
import { cashDifference, expectedCash, methodTotals } from "../domain/shiftSummary";
import { differenceLabel } from "../components/DifferenceBadge";
import { durationMs, formatDuration } from "../domain/duration";
import { paymentMeta } from "@/features/pos/tickets/paymentMethods";
import { useAppSelector } from "@/shared/store/hooks";
import { formatDateTime, formatMoney } from "@/shared/lib/format";

export const ShiftReport = () => {
    const report = useAppSelector((state) => state.print.shiftReport);
    if (!report) return null;

    const { session, summary } = report;
    const closed = session.status === "closed";
    const expected = expectedCash(session, summary);
    const difference =
        closed && session.closingCash !== undefined ? cashDifference(session.closingCash, expected) : undefined;

    return createPortal(
        <div
            className="print-only"
            style={{ width: "72mm", fontFamily: "monospace", fontSize: 11, color: "black", padding: 8 }}
        >
            <div style={{ textAlign: "center", marginBottom: 8 }}>
                <strong style={{ fontSize: 14 }}>MARKET MANAGER</strong>
                <div>{closed ? "CIERRE DE CAJA (Z)" : "CORTE PARCIAL (X)"}</div>
                <div>Turno #{session._id.slice(-8).toUpperCase()}</div>
            </div>
            <hr />
            <ReportLine label="Cajero" value={report.cashier} />
            <ReportLine label="Apertura" value={formatDateTime(session.createdAt)} />
            {closed && session.closedAt && <ReportLine label="Cierre" value={formatDateTime(session.closedAt)} />}
            {report.closedBy && report.closedBy !== report.cashier && (
                <ReportLine label="Cerrado por" value={report.closedBy} />
            )}
            <ReportLine
                label="Duración"
                value={formatDuration(durationMs(session.createdAt, session.closedAt ?? report.printedAt))}
            />
            <hr />
            <ReportLine label="Tickets" value={summary.ticketCount} />
            <ReportLine label="TOTAL VENDIDO" value={formatMoney(summary.salesTotal)} bold />
            <hr />
            {methodTotals(summary).map(({ method, amount }) => (
                <ReportLine key={method} label={paymentMeta({ method }).label} value={formatMoney(amount)} />
            ))}
            {summary.payments
                .filter((payment) => payment.account)
                .map((payment) => (
                    <ReportLine
                        key={`${payment.method}-${payment.account}`}
                        label={`  ${paymentMeta(payment).label}`}
                        value={formatMoney(payment.amount)}
                    />
                ))}
            <hr />
            <ReportLine label="Efectivo inicial" value={formatMoney(session.openingCash)} />
            <ReportLine label="Esperado" value={formatMoney(expected)} bold />
            {closed && session.closingCash !== undefined && (
                <ReportLine label="Contado" value={formatMoney(session.closingCash)} />
            )}
            {difference !== undefined && (
                <ReportLine label={differenceLabel(difference)} value={formatMoney(difference)} bold />
            )}
            {session.closingNotes && (
                <>
                    <hr />
                    <div>{session.closingNotes}</div>
                </>
            )}
            <hr />
            <div style={{ textAlign: "center", marginTop: 8 }}>Impreso {formatDateTime(report.printedAt)}</div>
            <div style={{ marginTop: 24, textAlign: "center" }}>______________________</div>
            <div style={{ textAlign: "center" }}>Firma</div>
        </div>,
        document.body
    );
};
