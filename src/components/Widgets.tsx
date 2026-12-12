import { useEffect, useState } from "react";
import { onNotice } from "../lib/notice";
import { scrollToElement } from "../lib/motion";
import { useScrolled } from "../hooks/useMotion";
import { IconChevronUp } from "./Icons";

export function BackToTop(): React.JSX.Element {
  const visible = useScrolled(700);
  return (
    <button
      type="button"
      className={`to-top ${visible ? "is-visible" : ""}`}
      aria-label="Back to top"
      onClick={() => {
        const top = document.getElementById("top");
        if (top) scrollToElement(top);
      }}
    >
      <IconChevronUp />
    </button>
  );
}

export function ToastHost(): React.JSX.Element {
  const [message, setMessage] = useState("");
  const [visible, setVisible] = useState(false);
  useEffect(
    () =>
      onNotice((text) => {
        setMessage(text);
        setVisible(true);
      }),
    [],
  );
  useEffect(() => {
    if (!visible) return;
    const id = window.setTimeout(() => setVisible(false), 3400);
    return () => window.clearTimeout(id);
  }, [visible, message]);
  return (
    <div className={`toast ${visible ? "is-visible" : ""}`} role="status" aria-live="polite">
      {message}
    </div>
  );
}

