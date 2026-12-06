import * as React from "react";
import { cn } from "@/lib/utils";

export function Input({ className, ...props }: React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      className={cn(
        "h-11 w-full rounded-md border border-line-2 bg-ink-2 px-3 text-[15px] text-paper placeholder:text-mute-2 transition-colors focus:border-sky focus:outline-none aria-[invalid=true]:border-danger",
        className,
      )}
      {...props}
    />
  );
}

export function Textarea({ className, ...props }: React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <textarea
      className={cn(
        "w-full rounded-md border border-line-2 bg-ink-2 px-3 py-2.5 text-[15px] leading-relaxed text-paper placeholder:text-mute-2 focus:border-sky focus:outline-none",
        className,
      )}
      {...props}
    />
  );
}

export function Label({ className, ...props }: React.LabelHTMLAttributes<HTMLLabelElement>) {
  return <label className={cn("mb-1.5 block text-sm font-medium text-paper", className)} {...props} />;
}

export function Select({ className, ...props }: React.SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <select
      className={cn("h-11 w-full rounded-md border border-line-2 bg-ink-2 px-3 text-[15px] text-paper focus:border-sky focus:outline-none", className)}
      {...props}
    />
  );
}
