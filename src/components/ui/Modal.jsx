import { useLayoutEffect, useRef } from "react";

// Native <dialog> shell shared by every pop-up. showModal() gives the focus
// trap, Esc, an inert page and ::backdrop for free; close() on unmount hands
// focus back to whatever opened it. Render it only while open.
//
// The dialog itself is the full-viewport click-away area; the panel centres
// with auto margins (not flex centring) so a tall form can still scroll to
// its top on a short phone. `bleed` drops the gutter for full-screen media.
export default function Modal({ onClose, label, bleed = false, panelClassName = "", children }) {
  const ref = useRef(null);

  useLayoutEffect(() => {
    const el = ref.current;
    el.showModal();
    return () => el.close();
  }, []);

  return (
    <dialog
      ref={ref}
      aria-label={label}
      data-lenis-prevent
      onCancel={(e) => { e.preventDefault(); onClose(); }}
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
      className={`m-0 h-full max-h-none w-full max-w-none overflow-y-auto overscroll-contain backdrop:bg-[#03070D]/90 open:flex ${
        bleed ? "bg-[#05080D] p-0" : "bg-transparent p-4"
      }`}
    >
      <div className={`relative m-auto ${panelClassName}`}>{children}</div>
    </dialog>
  );
}
