import { Arrow, cssVars } from "./ui";

export default function About(): React.JSX.Element {
  return (
    <section id="about" className="section about" aria-labelledby="about-title">
      <div className="container">
        <div className="about-grid">
          <div className="about-copy">
            <p className="eyebrow" data-reveal="fade">
              Beyond the ordinary
            </p>
            <h2 id="about-title" className="section-title" data-reveal style={cssVars({ "--d": "100ms" })}>
              We don't just build products. <span className="grad">We build possibilities.</span>
            </h2>
            <p className="about-text" data-reveal style={cssVars({ "--d": "200ms" })}>
              Forge Digital is an independent digital studio exploring the intersection of technology, creativity and
              human potential. We turn ideas into meaningful digital experiences, products and communities.
            </p>
            <a className="btn btn-ghost" href="#projects" data-reveal="fade" style={cssVars({ "--d": "300ms" })}>
              Learn more <Arrow />
            </a>
          </div>

          {/* Ideas taking form: dial → geometry → spark, each layer drifting at its own pace */}
          <div className="about-visual" data-reveal="scale" aria-hidden="true">
            <div className="about-layer" data-parallax="0.05">
              <svg viewBox="0 0 400 400" focusable="false">
                <defs>
                  <radialGradient id="about-glow">
                    <stop offset="0" stopColor="#8B5CF6" stopOpacity="0.5" />
                    <stop offset="0.6" stopColor="#3B82F6" stopOpacity="0.14" />
                    <stop offset="1" stopColor="#05060B" stopOpacity="0" />
                  </radialGradient>
                </defs>
                <circle cx="200" cy="200" r="192" fill="url(#about-glow)" />
                <circle cx="200" cy="200" r="186" fill="none" stroke="rgba(216,204,255,0.16)" />
                <circle cx="200" cy="200" r="176" fill="none" stroke="rgba(216,204,255,0.28)" strokeDasharray="1 17.43" />
              </svg>
            </div>
            <div className="about-layer" data-parallax="0.11">
              <svg viewBox="0 0 400 400" focusable="false">
                <defs>
                  <linearGradient id="about-ring" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0" stopColor="#3B82F6" />
                    <stop offset="0.55" stopColor="#A855F7" />
                    <stop offset="1" stopColor="#D8CCFF" stopOpacity="0.2" />
                  </linearGradient>
                </defs>
                <g className="rot-a">
                  <circle cx="200" cy="200" r="132" fill="none" stroke="url(#about-ring)" strokeWidth="1.5" strokeLinecap="round" strokeDasharray="430 400" />
                </g>
                <g className="rot-b">
                  <polygon points="296,200 248,283.1 152,283.1 104,200 152,116.9 248,116.9" fill="none" stroke="rgba(216,204,255,0.32)" />
                  <polygon points="296,200 152,283.1 152,116.9" fill="none" stroke="rgba(216,204,255,0.16)" />
                  <polygon points="104,200 248,116.9 248,283.1" fill="none" stroke="rgba(216,204,255,0.16)" />
                  {[
                    [296, 200],
                    [248, 283.1],
                    [152, 283.1],
                    [104, 200],
                    [152, 116.9],
                    [248, 116.9],
                  ].map(([x, y]) => (
                    <g key={`${x}-${y}`}>
                      <circle cx={x} cy={y} r="7" fill="rgba(168,85,247,0.25)" />
                      <circle cx={x} cy={y} r="2.6" fill="#D8CCFF" />
                    </g>
                  ))}
                </g>
                <g className="rot-c">
                  <circle cx="332" cy="200" r="4" fill="#D8CCFF" />
                  <circle cx="200" cy="68" r="2.5" fill="#A855F7" />
                  <circle cx="88" cy="266" r="2" fill="#60A5FA" />
                </g>
              </svg>
            </div>
            <div className="about-layer" data-parallax="0.17">
              <svg viewBox="0 0 400 400" focusable="false">
                <defs>
                  <radialGradient id="about-spark">
                    <stop offset="0" stopColor="#C4B5FD" stopOpacity="0.85" />
                    <stop offset="0.4" stopColor="#A855F7" stopOpacity="0.32" />
                    <stop offset="1" stopColor="#A855F7" stopOpacity="0" />
                  </radialGradient>
                </defs>
                <circle className="spark-halo" cx="200" cy="200" r="38" fill="url(#about-spark)" />
                <circle cx="200" cy="200" r="13" fill="none" stroke="rgba(245,243,255,0.45)" />
                <circle cx="200" cy="200" r="6.5" fill="#F5F3FF" />
              </svg>
            </div>
          </div>
        </div>

        <ol className="philosophy">
          {[
            { num: "01", title: "Think differently.", text: "Every project starts with a question, not a template. We look for the approach nobody has tried yet." },
            { num: "02", title: "Build intentionally.", text: "Less, but better. Every screen, sentence and feature has to earn its place." },
            { num: "03", title: "Grow continuously.", text: "We ship, listen, learn and refine — and we help our community do the same." },
          ].map((item, index) => (
            <li key={item.num} data-reveal style={cssVars({ "--d": `${index * 120}ms` })}>
              <span className="num">{item.num}</span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
