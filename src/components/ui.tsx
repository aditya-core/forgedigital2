import type { CSSProperties, ReactNode } from "react";
import { notify } from "../lib/notice";

export const cssVars = (vars: Record<string, string | number>): CSSProperties => vars as CSSProperties;

export const cx = (...parts: Array<string | false | null | undefined>): string => parts.filter(Boolean).join(" ");

/* Arrow that nudges forward when the parent button is hovered */
export function Arrow({ size = 16 }: { size?: number }): React.JSX.Element {
  return (
    <svg
      className="arrow"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M5 12h14" />
      <path d="M13 6l6 6-6 6" />
    </svg>
  );
}

interface SmartLinkProps {
  /** Destination. "" = not configured yet → fallback / notice. */
  href: string;
  /** In-page selector used when href is empty (e.g. "#pricing"). */
  fallback?: string;
  /** Notice shown when neither href nor fallback is available. */
  notice?: string;
  className?: string;
  ariaLabel?: string;
  onClick?: () => void;
  children: ReactNode;
  magnetic?: boolean;
}

/*
 * A link that never points at a destination that does not exist.
 * External http(s) URLs open in a new tab; empty values degrade gracefully.
 */
export function SmartLink({ href, fallback, notice = "This link is on its way — please check back soon.", className = "", ariaLabel, onClick, children, magnetic }: SmartLinkProps): React.JSX.Element {
  const url = href.trim();
  const magnet = magnetic ? { "data-magnetic": "" } : {};
  const label = ariaLabel ? { "aria-label": ariaLabel } : {};

  if (url) {
    const external = /^https?:/i.test(url);
    return (
      <a className={className} href={url} onClick={onClick} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})} {...magnet} {...label}>
        {children}
      </a>
    );
  }
  if (fallback) {
    return (
      <a className={className} href={fallback} onClick={onClick} {...magnet} {...label}>
        {children}
      </a>
    );
  }
  return (
    <button type="button" className={className} onClick={() => (onClick?.(), notify(notice))} {...magnet} {...label}>
      {children}
    </button>
  );
}

export function Eyebrow({ children, center = false, className }: { children: ReactNode; center?: boolean; className?: string }): React.JSX.Element {
  return <p className={cx("eyebrow", center && "is-center", className)}>{children}</p>;
}
