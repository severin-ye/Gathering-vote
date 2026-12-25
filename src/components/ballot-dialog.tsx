"use client";

import { type ReactNode, useLayoutEffect, useRef } from "react";

export function BallotDialog({ titleId, onDismiss, children }: {
  titleId: string;
  onDismiss: () => void;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useLayoutEffect(() => {
    const dialog = ref.current!;
    dialog.showModal();
    return () => dialog.close();
  }, []);
  return (
    <dialog ref={ref} className="modal-backdrop" aria-labelledby={titleId}
      onCancel={event => { event.preventDefault(); onDismiss(); }}>
      {children}
    </dialog>
  );
}
