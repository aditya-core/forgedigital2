import { useId } from "react";

/* Custom monogram: an "F" with flag-like diagonal arms, lit blue → violet. */
export default function Logo(): React.JSX.Element {
  const id = `logo-grad-${useId().replace(/[^a-zA-Z0-9]/g, "")}`;
  return (
    <span className="logo">
      <svg className="logo-mark" viewBox="0 0 32 32" aria-hidden="true" focusable="false">
        <defs>
          <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#60A5FA" />
            <stop offset="0.55" stopColor="#8B5CF6" />
            <stop offset="1" stopColor="#A855F7" />
          </linearGradient>
        </defs>
        <path d="M10 28V4h16.5l-4 6.5H16.5v5h8l-4 6.5h-4V28z" fill={`url(#${id})`} />
      </svg>
      <span className="logo-word">Forge Digital</span>
    </span>
  );
}
