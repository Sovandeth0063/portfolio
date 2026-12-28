import React, { useEffect, useRef } from "react";

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

// Open dialogs, topmost last. Only the topmost one reacts to the keyboard.
const stack = [];

/**
 * Accessible modal shell: moves focus inside on open, keeps Tab inside, closes
 * on Escape or backdrop click, locks page scroll, and returns focus on close.
 * Mount it only while the dialog is open. Add `data-autofocus` to a child to
 * focus that element first instead of the panel.
 */
export default function Dialog({
  label,
  onClose,
  backdropClassName = "",
  className = "",
  children,
}) {
  const panelRef = useRef(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useEffect(() => {
    const panel = panelRef.current;
    const opener = document.activeElement;
    const root = document.documentElement;

    if (stack.length === 0) {
      const scrollbar = window.innerWidth - root.clientWidth;
      root.style.overflow = "hidden";
      root.style.paddingRight = scrollbar ? `${scrollbar}px` : "";
    }
    stack.push(panel);
    (panel.querySelector("[data-autofocus]") || panel).focus({
      preventScroll: true,
    });

    const onKeyDown = (e) => {
      if (stack[stack.length - 1] !== panel) return;

      if (e.key === "Escape") {
        // Stop here so a dialog underneath does not close as well.
        e.stopImmediatePropagation();
        onCloseRef.current();
        return;
      }
      if (e.key !== "Tab") return;

      const items = [...panel.querySelectorAll(FOCUSABLE)].filter(
        (el) => el.getClientRects().length > 0
      );
      if (items.length === 0) {
        e.preventDefault();
        return;
      }
      const first = items[0];
      const last = items[items.length - 1];
      const active = document.activeElement;
      const outside = !panel.contains(active);

      if (e.shiftKey && (outside || active === first || active === panel)) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && (outside || active === last)) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      stack.splice(stack.indexOf(panel), 1);
      if (stack.length === 0) {
        root.style.overflow = "";
        root.style.paddingRight = "";
      }
      if (opener?.isConnected) opener.focus({ preventScroll: true });
    };
  }, []);

  return (
    <div
      className={`animate-backdrop-enter fixed inset-0 flex justify-center backdrop-blur-md ${backdropClassName}`}
      onClick={onClose}
    >
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label={label}
        tabIndex={-1}
        className={`animate-modal-enter focus:outline-none ${className}`}
        onClick={(e) => e.stopPropagation()}
      >
        {children}
      </div>
    </div>
  );
}
