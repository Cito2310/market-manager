// No verificado por humano
import { createPortal } from "react-dom";
import { useAppSelector } from "@/shared/store/hooks";
import { paymentMeta } from "./paymentMethods";
import { useProducts } from "@/features/catalog/products/useProducts";
import { useCustomerName } from "@/features/accounts/hooks/useCustomerName";
import { formatDateTime, formatMoney, formatNumber } from "@/shared/lib/format";

export const Receipt = () => {
    const { ticket, change } = useAppSelector((state) => state.print);
    const { byId } = useProducts();
    const customerName = useCustomerName();
    if (!ticket) return null;
    const onAccount = ticket.payments.filter((payment) => payment.customerId);

    return createPortal(
        <div
            className="print-only"
            style={{ width: "72mm", fontFamily: "monospace", fontSize: 11, color: "black", padding: 8 }}
        >
            <div style={{ textAlign: "center", marginBottom: 8 }}>
                <strong style={{ fontSize: 14 }}>MARKET MANAGER</strong>
                <div>{formatDateTime(ticket.occurredAt)}</div>
                <div>Ticket #{ticket._id.slice(-8).toUpperCase()}</div>
            </div>
            <hr />
            {ticket.items.map((item, index) => (
                <div key={index} style={{ margin: "4px 0" }}>
                    <div style={{ textTransform: "uppercase" }}>
                        {byId.get(item.productId)?.details.name ?? "Producto"}
                    </div>
                    <div style={{ display: "flex", justifyContent: "space-between" }}>
                        <span>
                            {formatNumber(item.quantity)} x {formatMoney(item.unitPrice)}
                        </span>
                        <span>{formatMoney(item.quantity * item.unitPrice)}</span>
                    </div>
                </div>
            ))}
            <hr />
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 14, fontWeight: "bold" }}>
                <span>TOTAL</span>
                <span>{formatMoney(ticket.total)}</span>
            </div>
            {ticket.payments.map((payment, index) => (
                <div key={index} style={{ display: "flex", justifyContent: "space-between" }}>
                    <span>
                        {paymentMeta(payment).label}
                        {payment.customerId && ` ${customerName(payment.customerId)}`}
                    </span>
                    <span>{formatMoney(payment.amount)}</span>
                </div>
            ))}
            {change > 0 && (
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                    <span>Vuelto</span>
                    <span>{formatMoney(change)}</span>
                </div>
            )}
            <hr />
            {onAccount.length > 0 && (
                <>
                    <div style={{ marginTop: 24, textAlign: "center" }}>______________________</div>
                    <div style={{ textAlign: "center" }}>Firma {customerName(onAccount[0].customerId)}</div>
                    <hr />
                </>
            )}
            <div style={{ textAlign: "center", marginTop: 8 }}>¡Gracias por su compra!</div>
        </div>,
        document.body
    );
};
