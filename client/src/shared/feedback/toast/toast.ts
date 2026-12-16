import { store } from "@/shared/store/store";
import { showToast, ToastTone } from "./toastSlice";

const push = (tone: ToastTone) => (message: string) => store.dispatch(showToast(tone, message));

export const toast = {
    info: push("info"),
    success: push("success"),
    error: push("error"),
    warning: push("warning")
};
