"use client";
import { useFormStatus } from "react-dom";
import { Button, type ButtonProps } from "@/components/ui/button";

export function SubmitButton({ children, pendingText, disabled, ...props }: ButtonProps & { pendingText?: string }) {
  const { pending } = useFormStatus();
  const off = pending || !!disabled;
  return (
    <Button type="submit" disabled={off} aria-disabled={off} {...props}>
      {pending ? pendingText ?? "Aguarde…" : children}
    </Button>
  );
}
