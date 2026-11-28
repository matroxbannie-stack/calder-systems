"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

function isEditable(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  return (
    target.tagName === "INPUT" ||
    target.tagName === "TEXTAREA" ||
    target.tagName === "SELECT" ||
    target.isContentEditable
  );
}

export default function CopyGuard() {
  const pathname = usePathname();

  useEffect(() => {
    const body = document.body;

    // The CEO Console must stay fully usable (copy ref, copy email, etc.)
    if (pathname.startsWith("/admin")) {
      body.classList.remove("copy-protect");
      return;
    }

    body.classList.add("copy-protect");

    const blockEvent = (e: Event) => {
      if (isEditable(e.target)) return;
      e.preventDefault();
    };

    const onCopy = (e: ClipboardEvent) => {
      if (isEditable(e.target)) return;
      e.preventDefault();
      e.clipboardData?.setData("text/plain", "");
    };

    const onKeyDown = (e: KeyboardEvent) => {
      const key = e.key.toLowerCase();
      const ctrl = e.ctrlKey || e.metaKey;

      const blocked =
        key === "f12" ||
        (ctrl && ["u", "s", "p"].includes(key)) ||
        (ctrl && e.shiftKey && ["i", "j", "c"].includes(key));

      if (blocked) {
        e.preventDefault();
      }
    };

    document.addEventListener("contextmenu", blockEvent);
    document.addEventListener("dragstart", blockEvent);
    document.addEventListener("selectstart", blockEvent);
    document.addEventListener("copy", onCopy);
    document.addEventListener("cut", onCopy);
    document.addEventListener("keydown", onKeyDown);

    return () => {
      body.classList.remove("copy-protect");
      document.removeEventListener("contextmenu", blockEvent);
      document.removeEventListener("dragstart", blockEvent);
      document.removeEventListener("selectstart", blockEvent);
      document.removeEventListener("copy", onCopy);
      document.removeEventListener("cut", onCopy);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [pathname]);

  return null;
}