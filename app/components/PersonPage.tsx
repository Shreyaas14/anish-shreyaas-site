import { SiteFooter, SiteHeader } from "./SiteChrome";

type PersonProps = {
  name: string;
  number: string;
  intro: string;
  detail: string;
  interests: string[];
};

export function PersonPage({ name, number, intro, detail, interests }: PersonProps) {
  return (
    <main>
      <SiteHeader />
      <section className="person-hero shell">
        <div className="person-number">profile {number}</div>
        <h1>{name}</h1>
      </section>
      <section className="person-about shell">
        <h2>About</h2>
        <div className="person-copy">
          <p className="person-lede">{intro}</p>
          <p>{detail}</p>
        </div>
        <div className="person-notes">
          <strong>Interested in</strong>
          {interests.map((interest) => <span key={interest}>{interest}</span>)}
        </div>
      </section>
      <section className="person-contact shell">
        <h2>Say hello</h2>
        <a href="mailto:hello@example.com">start a conversation</a>
      </section>
      <SiteFooter />
    </main>
  );
}
