import { useEffect, useState } from "react";
import { CheckCircle, XCircle, Info, X } from "lucide-react";
import { cn } from "@/lib/utils";

export type ToastType = "success" | "error" | "info";

export interface ToastMessage {
  id: number;
  type: ToastType;
  title: string;
  description?: string;
}

/* ── Global toast queue ─────────────────────────────────────────────────── */

let _listeners: ((t: ToastMessage) => void)[] = [];
let _id = 0;

export function toast(type: ToastType, title: string, description?: string) {
  const msg: ToastMessage = { id: ++_id, type, title, description };
  _listeners.forEach((fn) => fn(msg));
}

/* ── Provider (mount once in shell) ────────────────────────────────────── */

export function ToastProvider() {
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  useEffect(() => {
    const handler = (t: ToastMessage) => {
      setToasts((prev) => [...prev, t]);
      setTimeout(() => setToasts((prev) => prev.filter((x) => x.id !== t.id)), 4000);
    };
    _listeners.push(handler);
    return () => {
      _listeners = _listeners.filter((fn) => fn !== handler);
    };
  }, []);

  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-5 right-5 z-[100] flex flex-col gap-2">
      {toasts.map((t) => (
        <div
          key={t.id}
          className={cn(
            "flex w-80 items-start gap-3 rounded-sm border bg-surface px-4 py-3 shadow-erp-md",
            t.type === "success" && "border-primary",
            t.type === "error" && "border-foreground/30",
            t.type === "info" && "border-border-strong",
          )}
        >
          {t.type === "success" && (
            <CheckCircle className="mt-0.5 size-4 shrink-0 text-primary" strokeWidth={2} />
          )}
          {t.type === "error" && (
            <XCircle className="mt-0.5 size-4 shrink-0 text-foreground" strokeWidth={2} />
          )}
          {t.type === "info" && (
            <Info className="mt-0.5 size-4 shrink-0 text-muted-foreground" strokeWidth={2} />
          )}
          <div className="min-w-0 flex-1">
            <p className="text-[13px] font-semibold">{t.title}</p>
            {t.description && (
              <p className="mt-0.5 text-[12px] text-muted-foreground">{t.description}</p>
            )}
          </div>
          <button
            onClick={() => setToasts((prev) => prev.filter((x) => x.id !== t.id))}
            className="mt-0.5 shrink-0 text-muted-foreground hover:text-foreground"
          >
            <X className="size-3.5" strokeWidth={2} />
          </button>
        </div>
      ))}
    </div>
  );
}
