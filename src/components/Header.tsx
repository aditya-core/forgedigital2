import { useEffect, useRef, useState } from "react";
import { links, socials } from "../config";
import { useActiveSection, useScrolled } from "../hooks/useMotion";
import { cssVars, SmartLink, Arrow } from "./ui";
import Logo from "./Logo";
import { IconInstagram, IconLinkedIn, IconX, IconYouTube } from "./Icons";

const NAV_ITEMS = [
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "focus-forge", label: "Focus Forge" },
] as const;

const NAV_IDS: readonly string[] = NAV_ITEMS.map((item) => item.id);

const SOCIAL_ICONS: Record<string, React.JSX.Element> = {
  instagram: <IconInstagram />,
  linkedin: <IconLinkedIn />,
  x: <IconX />,
  youtube: <IconYouTube />,
};

function SocialLinks(): React.JSX.Element {
  return (
    <ul className="socials" aria-label="Social media">
      {socials.map((social) => (
        <li key={social.id}>
          <SmartLink
            className="social-link"
            href={social.url}
            ariaLabel={social.label}
            notice={`${social.label} profile — link coming soon.`}
          >
            {SOCIAL_ICONS[social.id]}
          </SmartLink>
        </li>
      ))}
    </ul>
  );
}

export default function Header(): React.JSX.Element {
  const scrolled = useScrolled(24);
  const active = useActiveSection(NAV_IDS);
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);
  const close = () => setOpen(false);

  /* Focus the first item when the menu opens */
  useEffect(() => {
    if (open) firstLinkRef.current?.focus({ preventScroll: true });
  }, [open]);

  /* Lock scroll, compensate for the scrollbar, close on Escape, restore focus */
  useEffect(() => {
    if (!open) return;
    const { body, documentElement } = document;
    const previousOverflow = body.style.overflow;
    const previousPadding = body.style.paddingRight;
    const gap = window.innerWidth - documentElement.clientWidth;
    body.style.overflow = "hidden";
    if (gap > 0) {
      body.style.paddingRight = `${gap}px`;
      documentElement.style.setProperty("--sb", `${gap}px`);
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => {
      body.style.overflow = previousOverflow;
      body.style.paddingRight = previousPadding;
      documentElement.style.removeProperty("--sb");
      document.removeEventListener("keydown", onKeyDown);
      toggleRef.current?.focus({ preventScroll: true });
    };
  }, [open]);

  return (
    <>
      <header className={`site-header ${scrolled ? "is-scrolled" : ""}`} id="top">
        <div className="header-inner">
          <div className="header-left">
            <SocialLinks />
            <button
              ref={toggleRef}
              type="button"
              className="menu-toggle"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((value) => !value)}
            >
              <span className="bars" aria-hidden="true">
                <span />
                <span />
                <span />
              </span>
            </button>
          </div>

          <a className="logo" href="#top" aria-label="Forge Digital — home">
            <Logo />
          </a>

          <div className="header-right">
            <nav className="header-nav" aria-label="Primary">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.id}
                  className={`nav-link ${active === item.id ? "is-active" : ""}`}
                  href={`#${item.id}`}
                  aria-current={active === item.id ? "true" : undefined}
                >
                  {item.label}
                </a>
              ))}
            </nav>
            <div className="header-actions">
              <a className="btn btn-outline" href="#projects" data-magnetic="">
                Explore Projects <Arrow />
              </a>
              <SmartLink className="btn btn-light" href={links.joinCommunity} fallback="#pricing" magnetic>
                Join Us
              </SmartLink>
            </div>
            <SmartLink className="btn btn-light btn-sm header-join" href={links.joinCommunity} fallback="#pricing">
              Join Us
            </SmartLink>
          </div>
        </div>
      </header>

      <div
        id="mobile-menu"
        className={`mobile-menu ${open ? "is-open" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-label="Site menu"
        inert={!open}
      >
        <nav className="mobile-nav" aria-label="Mobile">
          {NAV_ITEMS.map((item, index) => (
            <a
              key={item.id}
              ref={index === 0 ? firstLinkRef : undefined}
              className={`mobile-link ${active === item.id ? "is-active" : ""}`}
              style={cssVars({ "--i": index })}
              href={`#${item.id}`}
              onClick={close}
            >
              {item.label}
            </a>
          ))}
        </nav>
        <div className="mobile-actions" style={cssVars({ "--i": 3 })}>
          <a className="btn btn-outline btn-block" href="#projects" onClick={close}>
            Explore Projects <Arrow />
          </a>
          <SmartLink className="btn btn-primary btn-block" href={links.joinCommunity} fallback="#pricing" onClick={close}>
            Join Us <Arrow />
          </SmartLink>
        </div>
        <div className="mobile-socials" style={cssVars({ "--i": 4 })}>
          <SocialLinks />
        </div>
        <p className="mobile-foot" style={cssVars({ "--i": 5 })}>
          forgedigital.online
        </p>
      </div>
    </>
  );
}
