import { SiteFooter, SiteHeader } from "./components/SiteChrome";
import { posts } from "./lib/content";

export default function Home() {
  const latest = posts.slice(0, 3);

  return (
    <main>
      <SiteHeader />
      <div className="home-column shell">
      <section className="intro" aria-labelledby="hero-title">
        <h1 id="hero-title">Independent projects</h1>
        <p>
          Two friends making useful, curious things across software, systems,
          and the occasional strange idea.
        </p>
      </section>

      <section id="about-us" className="about-us">
        <h2>About us</h2>
        <p>
          We are friends, builders, and frequent collaborators. Anish works where
          software meets the texture of real operations; Shreyaas builds systems
          that make complicated coordination easier to understand.
        </p>
        <p>
          This site is our shared index of what we launch, learn, and leave in
          progress. You can also meet <a href="/anish">Anish</a> and <a href="/shreyaas">Shreyaas</a> separately.
        </p>
      </section>

      <section className="latest">
        <div className="section-heading">
          <h2>Latest writings</h2>
          <a href="/writings">all writings</a>
        </div>
        <div className="post-list">
          {latest.map((post) => (
            <a className="post-row" href={`/writings/${post.slug}`} key={post.slug}>
              <span className="post-title">{post.title}</span>
              <span className="post-date">{post.date}</span>
            </a>
          ))}
        </div>
      </section>
      <section className="home-note">
        <h2>Currently</h2>
        <p>Building private agent channels, exploring machine payments, and learning from live systems.</p>
      </section>
      </div>
      <SiteFooter />
    </main>
  );
}
