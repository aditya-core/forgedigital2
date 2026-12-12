import { links } from "../config";
import { Arrow, SmartLink, cssVars } from "./ui";

const HIGHLIGHTS = ["Public speaking", "Debate and argumentation", "Extempore challenges", "Group discussions", "Communication development"];

export default function Products(): React.JSX.Element {
  return (
    <section id="projects" className="section products" aria-labelledby="projects-title">
      <div className="container">
        <div className="section-head">
          <p className="eyebrow" data-reveal="fade">
            What we're building
          </p>
          <h2 id="projects-title" className="section-title" data-reveal style={cssVars({ "--d": "100ms" })}>
            Ideas deserve to become <span className="grad">something real.</span>
          </h2>
          <p className="section-lede" data-reveal style={cssVars({ "--d": "200ms" })}>
            We build a small number of things, and we build them with care. Each project is designed to help people
            think more clearly, express themselves more confidently and connect more meaningfully.
          </p>
        </div>

        <div data-reveal="scale">
          <article id="focus-forge" className="product-card" data-tilt="3" aria-labelledby="focus-forge-title">
            <div className="product-body">
              <p className="product-tag">Flagship community</p>
              <h3 id="focus-forge-title" className="product-title">
                Focus Forge
              </h3>
              <p className="product-desc">
                A global practice community designed to help people think clearly, communicate confidently and speak
                persuasively.
              </p>
              <ul className="product-points" aria-label="What you practise">
                {HIGHLIGHTS.map((item) => (
                  <li key={item} className="chip">
                    {item}
                  </li>
                ))}
              </ul>
              <SmartLink className="btn btn-primary" href={links.focusForge} fallback="#pricing" magnetic>
                Explore Focus Forge <Arrow />
              </SmartLink>
            </div>

            <div className="product-visual" aria-hidden="true">
              <svg className="ff-svg" viewBox="0 0 400 400" focusable="false">
                <defs>
                  <linearGradient id="ff-grad" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0" stopColor="#3B82F6" />
                    <stop offset="1" stopColor="#A855F7" />
                  </linearGradient>
                </defs>
                {[0, 1, 2, 3].map((index) => (
                  <g key={index} className="ripple" style={{ animationDelay: `${index * 1.1}s` }}>
                    <circle cx="200" cy="200" r="72" fill="none" stroke="url(#ff-grad)" strokeWidth="1.5" strokeDasharray="320 132" strokeLinecap="round" />
                  </g>
                ))}
                <circle cx="200" cy="200" r="58" fill="none" stroke="rgba(216,204,255,0.22)" />
                <circle cx="200" cy="200" r="42" fill="#101225" stroke="url(#ff-grad)" strokeWidth="1.5" />
                <g transform="translate(186 186)">
                  <path d="M10 28V4h16.5l-4 6.5H16.5v5h8l-4 6.5h-4V28z" fill="url(#ff-grad)" />
                </g>
              </svg>
              <div className="eq">
                {[0.55, 0.9, 0.4, 1, 0.65, 0.85, 0.5].map((height, index) => (
                  <span key={index} style={{ animationDelay: `${-index * 0.17}s`, animationDuration: `${1.1 + (index % 3) * 0.2}s`, height: `${height * 100}%` }} />
                ))}
              </div>
            </div>
          </article>
        </div>

        <div className="more-card" data-reveal="fade" style={cssVars({ "--d": "160ms" })}>
          <span className="orbit" aria-hidden="true" />
          <div>
            <h3>More projects are in development</h3>
            <p>New ideas are taking shape behind the scenes. Join the community to hear about them first.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
