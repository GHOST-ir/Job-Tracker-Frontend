"use client";

import React, { createContext, useContext, useState } from "react";
import { cn } from "@/lib/cn";

type ToastType = "success" | "error" | "info";

type Toast = {
  id: string;
  title: string;
  type?: ToastType;
};

type ToastContextValue = {
  notify: (toast: Omit<Toast, "id">) => void;
};

const ToastContext = createContext<ToastContextValue | null>(null);

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const notify = (toast: Omit<Toast, "id">) => {
    const id = crypto.randomUUID();
    setToasts((prev) => [...prev, { id, ...toast }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 2500);
  };

  return (
    <ToastContext.Provider value={{ notify }}>
      {children}
      <div className="fixed bottom-4 right-4 z-50 space-y-2">
        {toasts.map((t) => (
          <div
            key={t.id}
            className={cn(
              "rounded-xl border px-4 py-2 text-sm shadow-lg backdrop-blur",
              t.type === "success" &&
                "border-green-500/30 bg-green-500/15 text-green-200",
              t.type === "error" &&
                "border-rose-500/30 bg-rose-500/15 text-rose-200",
              t.type === "info" &&
                "border-blue-500/30 bg-blue-500/15 text-blue-200"
            )}
          >
            {t.title}
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error("useToast must be used inside ToastProvider");
  return ctx;
}
