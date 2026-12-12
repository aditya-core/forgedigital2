import { useState } from "react";
import { faqEntries, links, pricingFeatures, pricingPlans } from "../config";
import { notify } from "../lib/notice";
import { Arrow, SmartLink, cssVars, cx } from "./ui";
import { IconCheck } from "./Icons";

function JoinButton({ className, planId }: { className: string; planId: string }): React.JSX.Element {
  const mailto = links.contactEmail ? `mailto:${links.contactEmail}?subject=${encodeURIComponent("Focus Forge membership")}` : "";
  return (
    <SmartLink
      className={className}
      href={links.joinCommunity}
      fallback={mailto}
      notice="Membership links are being finalised — please check back shortly."
      magnetic
    >
      Join Focus Forge <Arrow />
      <span className="sr-only" style={{ position: "absolute", width: 1, height: 1, overflow: "hidden", clipPath: "inset(50%)" }}>
        — {planId}
      </span>
    </SmartLink>
  );
}

export default function Pricing(): React.JSX.Element {
  return (
    <section id="pricing" className="section pricing" aria-labelledby="pricing-title">
      <div className="container">
        <div className="section-head is-center">
          <p className="eyebrow is-center" data-reveal="fade">
            Join the experience
          </p>
          <h2 id="pricing-title" className="section-title" data-reveal style={cssVars({ "--d": "100ms" })}>
            Invest in the way you <span className="grad">express yourself.</span>
          </h2>
          <p className="section-lede" data-reveal style={cssVars({ "--d": "200ms" })}>
            Focus Forge membership gives you a structured space to practise, participate and track your progress —
            wherever you are in the world.
          </p>
        </div>

        <ul className="pricing-grid">
          {pricingPlans.map((plan, index) => (
            <li key={plan.id} data-reveal={index === 0 ? "left" : "right"} style={cssVars({ "--d": `${index * 120}ms` })}>
              <article className={cx("price-card", plan.featured && "is-featured")} data-tilt="3">
                {plan.featured && <span className="price-badge">Featured</span>}
                <h3 className="price-name">{plan.name}</h3>
                <p className="price-region">{plan.region}</p>
                <p className="price-row">
                  <span className="price-symbol">{plan.symbol}</span>
                  <span className="price-amount">{plan.price.toLocaleString("en-US")}</span>
                  <span className="price-period">/ {plan.period}</span>
                </p>
                <p className="price-note">Billed monthly.</p>
                <ul className="features">
                  {pricingFeatures.map((feature) => (
                    <li key={feature}>
                      <span className="check">
                        <IconCheck />
                      </span>
                      {feature}
                    </li>
                  ))}
                </ul>
                <JoinButton className={plan.featured ? "btn btn-primary" : "btn btn-outline"} planId={plan.name} />
              </article>
            </li>
          ))}
        </ul>

        <p className="pricing-foot" data-reveal="fade">
          Prices are shown in USD and INR. Questions about membership?{" "}
          {links.contactEmail ? (
            <a href={`mailto:${links.contactEmail}`}>Get in touch</a>
          ) : (
            <button
              type="button"
              onClick={() => notify("Contact details are being finalised — please check back shortly.")}
            >
              Get in touch
            </button>
          )}
        </p>
      </div>
    </section>
  );
}

/* --------------------------------------------------------------------- FAQ */
export function Faq(): React.JSX.Element {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  return (
    <section id="faq" className="section faq" aria-labelledby="faq-title">
      <div className="container">
        <div className="section-head is-center">
          <p className="eyebrow is-center" data-reveal="fade">
            Good to know
          </p>
          <h2 id="faq-title" className="section-title" data-reveal style={cssVars({ "--d": "100ms" })}>
            Questions, <span className="grad">answered.</span>
          </h2>
        </div>
        <ul className="faq-list">
          {faqEntries.map((entry, index) => {
            const open = openIndex === index;
            const buttonId = `faq-button-${index}`;
            const panelId = `faq-panel-${index}`;
            return (
              <li key={entry.question} className="faq-item" data-reveal="fade" style={cssVars({ "--d": `${index * 70}ms` })}>
                <h3>
                  <button
                    type="button"
                    className="faq-q"
                    id={buttonId}
                    aria-expanded={open}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(open ? null : index)}
                  >
                    {entry.question}
                    <span className="faq-icon" aria-hidden="true" />
                  </button>
                </h3>
                <div id={panelId} className={cx("faq-a", open && "is-open")} role="region" aria-labelledby={buttonId} inert={!open}>
                  <div className="faq-a-inner">
                    <p>{entry.answer}</p>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
