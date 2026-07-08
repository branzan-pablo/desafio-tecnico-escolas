import { create } from 'zustand';

export type ToastVariant = 'success' | 'error';

export interface ToastItem {
  id: number;
  message: string;
  variant: ToastVariant;
}

interface ToastState {
  toasts: ToastItem[];
  push: (message: string, variant: ToastVariant) => void;
  dismiss: (id: number) => void;
}

const DURATION = 2600;
let counter = 0;

const createToastStore = () =>
  create<ToastState>((set) => ({
    toasts: [],
    push: (message, variant) => {
      counter += 1;
      const id = counter;
      set((state) => ({ toasts: [...state.toasts, { id, message, variant }] }));
      setTimeout(() => {
        set((state) => ({ toasts: state.toasts.filter((toast) => toast.id !== id) }));
      }, DURATION);
    },
    dismiss: (id) => set((state) => ({ toasts: state.toasts.filter((toast) => toast.id !== id) })),
  }));

// Lightweight, self-contained toast queue. Pinned to a single instance on
// globalThis so the store survives web code-splitting: the screen that pushes a
// toast and the host that renders it must share one store, even when bundled
// into separate route chunks.
const globalRef = globalThis as typeof globalThis & {
  __schoolsToastStore?: ReturnType<typeof createToastStore>;
};

export const useToastStore = globalRef.__schoolsToastStore ?? createToastStore();
globalRef.__schoolsToastStore = useToastStore;

// Fire-and-forget helpers so screens can call `toast.success(...)` without a hook.
export const toast = {
  success: (message: string) => useToastStore.getState().push(message, 'success'),
  error: (message: string) => useToastStore.getState().push(message, 'error'),
};
