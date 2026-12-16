import { Modal } from "@/shared/ui/Modal";
import { Button } from "@/shared/ui/Button";
import { answerConfirm } from "./confirm";
import { useAppSelector } from "@/shared/store/hooks";

export const ConfirmDialog = () => {
    const request = useAppSelector((state) => state.confirm.request);
    const close = (value: boolean) => request && answerConfirm(request.id, value);

    return (
        <Modal
            open={request !== null}
            onClose={() => close(false)}
            title={request?.title}
            width="max-w-sm"
            footer={
                <>
                    <Button variant="ghost" onClick={() => close(false)}>
                        Cancelar
                    </Button>
                    <Button variant={request?.danger ? "danger" : "primary"} onClick={() => close(true)} autoFocus>
                        {request?.confirmLabel ?? "Confirmar"}
                    </Button>
                </>
            }
        >
            <p className="px-4 py-4 text-[13px] leading-relaxed text-muted">{request?.message}</p>
        </Modal>
    );
};
