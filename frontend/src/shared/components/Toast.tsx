"use client";

import { AlertCircleIcon, Cancel01Icon, CheckmarkCircle01Icon, InformationCircleIcon } from "hugeicons-react";
import { useSyncExternalStore } from "react";

export type ToastType = "success" | "error" | "info";

export interface ToastOptions {
  duration?: number;
}

interface ToastItem {
  id: number;
  type: ToastType;
  message: string;
}

const MAX_TOASTS = 4;
const DEFAULT_DURATION = 4000;

const EMPTY: ToastItem[] = [];
let snapshot: ToastItem[] = EMPTY;
let nextId = 1;
const listeners = new Set<() => void>();
const timers = new Map<number, ReturnType<typeof setTimeout>>();

function emit() {
  listeners.forEach((listener) => listener());
}

function dismiss(id?: number) {
  const ids = id === undefined ? [...snapshot.map((item) => item.id)] : [id];
  let changed = false;

  ids.forEach((toastId) => {
    const timer = timers.get(toastId);
    if (timer !== undefined) {
      clearTimeout(timer);
      timers.delete(toastId);
      changed = true;
    } else if (snapshot.some((item) => item.id === toastId)) {
      changed = true;
    }
  });

  if (!changed) return;
  snapshot = snapshot.filter((item) => !ids.includes(item.id));
  emit();
}

function push(
  type: ToastType,
  message: string,
  options?: ToastOptions,
): number {
  const id = nextId++;
  snapshot = [...snapshot, { id, type, message }];

  while (snapshot.length > MAX_TOASTS) {
    const oldest = snapshot[0];
    snapshot = snapshot.slice(1);
    const oldestTimer = timers.get(oldest.id);
    if (oldestTimer !== undefined) {
      clearTimeout(oldestTimer);
      timers.delete(oldest.id);
    }
  }

  const duration = options?.duration ?? DEFAULT_DURATION;
  if (duration > 0) {
    timers.set(
      id,
      setTimeout(() => dismiss(id), duration),
    );
  }

  emit();
  return id;
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

const getSnapshot = () => snapshot;
const getServerSnapshot = () => EMPTY;

/**
 * @example
 * toast.success("test");
 * toast.error("test");
 * toast.info("test");
 */
export const toast = {
  success: (message: string, options?: ToastOptions) =>
    push("success", message, options),
  error: (message: string, options?: ToastOptions) =>
    push("error", message, options),
  info: (message: string, options?: ToastOptions) =>
    push("info", message, options),
  dismiss,
};

const toastIcons = {
  success: CheckmarkCircle01Icon,
  error: AlertCircleIcon,
  info: InformationCircleIcon,
} satisfies Record<ToastType, typeof InformationCircleIcon>;

function ToastCard({ item }: { item: ToastItem }) {
  const Icon = toastIcons[item.type];

  return (
    <div
      role="status"
      dir="rtl"
      className="pointer-events-auto flex w-full items-start gap-3 rounded-2xl border border-line bg-surface px-4 py-3"
    >
      <span className="grid size-8 shrink-0 place-items-center rounded-xl bg-paper text-ink">
        <Icon size={20} aria-hidden />
      </span>

      <p className="flex-1 pt-1 text-[13px] font-bold leading-relaxed text-ink">
        {item.message}
      </p>

      <button
        type="button"
        onClick={() => toast.dismiss(item.id)}
        aria-label="إغلاق الرسالة"
        className="grid size-7 shrink-0 place-items-center rounded-lg text-muted transition-colors hover:bg-paper hover:text-ink"
      >
        <Cancel01Icon size={16} aria-hidden />
      </button>
    </div>
  );
}

export function Toaster() {
  const items = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  return (
    <div
      aria-live="polite"
      aria-atomic="false"
      className="fixed top-4 left-1/2 -translate-x-1/2 z-[100] flex flex-col gap-2 w-[min(92vw,420px)] pointer-events-none"
    >
      {items.map((item) => (
        <ToastCard key={item.id} item={item} />
      ))}
    </div>
  );
}
