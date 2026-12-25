"use client";

import { Trash2 } from "lucide-react";

export function DeleteForm({
  action,
  id,
  label,
  confirmMessage,
}: {
  action: (formData: FormData) => Promise<void>;
  id: string;
  label: string;
  confirmMessage: string;
}) {
  return (
    <form
      action={action}
      onSubmit={(event) => {
        if (!window.confirm(confirmMessage)) event.preventDefault();
      }}
    >
      <input type="hidden" name="id" value={id} />
      <button
        type="submit"
        aria-label={label}
        title={label}
        className="inline-flex size-9 items-center justify-center rounded-full border border-line text-muted transition-colors hover:border-amber/40 hover:bg-amber-soft hover:text-amber"
      >
        <Trash2 aria-hidden="true" className="size-3.5" />
      </button>
    </form>
  );
}
