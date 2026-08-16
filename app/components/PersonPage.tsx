import { SiteFooter, SiteHeader } from "./SiteChrome";

type PersonProps = {
  name: string;
  initials: string;
  number: string;
  intro: string;
  detail: string;
  interests: string[];
};

export function PersonPage({ name, initials, number, intro, detail, interests }: PersonProps) {
  return (
    <main>
      <SiteHeader />
      <section className="person-hero shell">
        <div className="person-number label">Profile / {number}</div>
        <h1>{name}</h1>
        <div className="portrait-mark" aria-hidden="true">
          <span>{initials}</span><i /><i /><i />
        </div>
      </section>
      <section className="person-about shell section-rule">
        <div className="section-index label">About</div>
        <div className="person-copy">
          <p className="person-lede">{intro}</p>
          <p>{detail}</p>
        </div>
        <div className="person-notes label">
          <span>Interested in</span>
          {interests.map((interest, index) => <span key={interest}>0{index + 1} {interest}</span>)}
        </div>
      </section>
      <section className="person-contact shell section-rule">
        <span className="label">Say hello</span>
        <a href="mailto:hello@example.com">Start a conversation <span>↗</span></a>
      </section>
      <SiteFooter />
    </main>
  );
}
