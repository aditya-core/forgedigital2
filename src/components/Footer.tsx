import { links, site, socials } from "../config";
import { Arrow, SmartLink } from "./ui";
import Logo from "./Logo";
import { IconInstagram, IconLinkedIn, IconMail, IconX, IconYouTube } from "./Icons";

const NAVIGATION = [
  { label: "Home", href: "#top" },
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Focus Forge", href: "#focus-forge" },
];

const LEGAL = [
  { label: "Privacy Policy", url: links.legal.privacy },
  { label: "Terms and Conditions", url: links.legal.terms },
  { label: "Refund Policy", url: links.legal.refund },
];

const SOCIAL_ICONS: Record<string, React.JSX.Element> = {
  instagram: <IconInstagram />,
  linkedin: <IconLinkedIn />,
  x: <IconX />,
  youtube: <IconYouTube />,
};

export default function Footer(): React.JSX.Element {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-main">
          <div className="footer-col f-brand">
            <a className="logo" href="#top" aria-label="Forge Digital — back to top">
              <Logo />
            </a>
            <p>{site.description}</p>
            <span className="f-rule" aria-hidden="true" />
          </div>

          <nav className="footer-col" aria-label="Footer">
            <h2>Navigation</h2>
            <ul className="footer-links">
              {NAVIGATION.map((item) => (
                <li key={item.label}>
                  <a className="footer-link" href={item.href}>
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="footer-col f-focus">
            <h2>Focus Forge</h2>
            <p>A global practice community for communication, debate and public speaking.</p>
            <SmartLink className="btn btn-outline btn-sm" href={links.joinCommunity} fallback="#pricing" magnetic>
              Join Focus Forge <Arrow />
            </SmartLink>
          </div>

          <div className="footer-col">
            <h2>Connect</h2>
            <ul className="footer-links">
              {socials.map((social) => (
                <li key={social.id}>
                  <SmartLink className="footer-link" href={social.url} notice={`${social.label} profile — link coming soon.`}>
                    {SOCIAL_ICONS[social.id]}
                    {social.label}
                  </SmartLink>
                </li>
              ))}
              <li>
                <SmartLink
                  className="footer-link"
                  href={links.contactEmail ? `mailto:${links.contactEmail}` : ""}
                  notice="Contact details are being finalised — please check back shortly."
                >
                  <IconMail />
                  Contact
                </SmartLink>
              </li>
            </ul>
          </div>

          <div className="footer-col">
            <h2>Legal</h2>
            <ul className="footer-links">
              {LEGAL.map((item) => (
                <li key={item.label}>
                  <SmartLink className="footer-link" href={item.url} notice={`${item.label} will be published here shortly.`}>
                    {item.label}
                  </SmartLink>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© 2026 {site.name}. All rights reserved.</p>
          <a href="#top">{site.domain}</a>
        </div>
      </div>
    </footer>
  );
}
