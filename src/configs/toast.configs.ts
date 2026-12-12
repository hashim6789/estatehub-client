import type { SweetAlertIcon, SweetAlertOptions } from "sweetalert2";

export type ToastType = "success" | "error" | "warning" | "info";

export type ConfirmOptions = {
  title: string;
  text?: string;
  icon?: SweetAlertIcon;
  confirmButtonText?: string;
  cancelButtonText?: string;
  danger?: boolean;
};

export type ToastManager = {
  success: (title: string, text?: string) => Promise<unknown>;
  error: (title: string, text?: string) => Promise<unknown>;
  warning: (title: string, text?: string) => Promise<unknown>;
  info: (title: string, text?: string) => Promise<unknown>;
  confirm: (options: ConfirmOptions | string) => Promise<boolean>;
  loading: (title?: string, text?: string) => Promise<() => void>;
  close: () => void;
};

const TOAST_TIMER_MS = 3500;

const TOAST_CLASSES: SweetAlertOptions["customClass"] = {
  popup: "rounded-xl border border-gray-100 px-4 py-3 shadow-lg",
  title: "text-sm font-semibold text-gray-900",
  htmlContainer: "text-sm text-gray-600",
  timerProgressBar: "bg-blue-600",
};

const MODAL_CLASSES: SweetAlertOptions["customClass"] = {
  popup: "rounded-2xl px-6 py-6",
  title: "text-lg font-semibold text-gray-900",
  htmlContainer: "text-sm text-gray-600",
};

const CONFIRM_BUTTON = "rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700 focus:outline-none";
const DANGER_BUTTON = "rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-700 focus:outline-none";
const CANCEL_BUTTON = "rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-50 focus:outline-none";

let swalPromise: Promise<typeof import("sweetalert2").default> | null = null;

function loadSwal() {
  if (typeof window === "undefined") {
    return Promise.reject(new Error("Toast is only available in the browser."));
  }
  swalPromise ??= import("sweetalert2").then((mod) => mod.default);
  return swalPromise;
}

async function fireToast(type: ToastType, title: string, text?: string) {
  const Swal = await loadSwal();
  return Swal.fire({
    toast: true,
    position: "bottom-end",
    icon: type,
    title,
    text,
    showConfirmButton: false,
    showCloseButton: true,
    timer: TOAST_TIMER_MS,
    timerProgressBar: true,
    customClass: TOAST_CLASSES,
    didOpen: (element) => {
      element.onmouseenter = Swal.stopTimer;
      element.onmouseleave = Swal.resumeTimer;
    },
  });
}

async function confirm(options: ConfirmOptions | string): Promise<boolean> {
  const resolved: ConfirmOptions = typeof options === "string" ? { title: options } : options;
  const Swal = await loadSwal();

  const result = await Swal.fire({
    title: resolved.title,
    text: resolved.text,
    icon: resolved.icon ?? "warning",
    showCancelButton: true,
    confirmButtonText: resolved.confirmButtonText ?? "Confirm",
    cancelButtonText: resolved.cancelButtonText ?? "Cancel",
    reverseButtons: true,
    focusCancel: true,
    buttonsStyling: false,
    customClass: {
      ...MODAL_CLASSES,
      confirmButton: resolved.danger ? DANGER_BUTTON : CONFIRM_BUTTON,
      cancelButton: CANCEL_BUTTON,
    },
  });

  return result.isConfirmed;
}

async function loading(title = "Please wait...", text?: string): Promise<() => void> {
  const Swal = await loadSwal();

  void Swal.fire({
    title,
    text,
    allowOutsideClick: false,
    allowEscapeKey: false,
    showConfirmButton: false,
    customClass: MODAL_CLASSES,
    didOpen: () => Swal.showLoading(),
  });

  return () => Swal.close();
}

function close() {
  void loadSwal()
    .then((Swal) => Swal.close())
    .catch(() => undefined);
}

export const toast: ToastManager = {
  success: (title, text) => fireToast("success", title, text),
  error: (title, text) => fireToast("error", title, text),
  warning: (title, text) => fireToast("warning", title, text),
  info: (title, text) => fireToast("info", title, text),
  confirm,
  loading,
  close,
};
