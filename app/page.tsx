import { SiteFooter, SiteHeader } from "./components/SiteChrome";
import { posts } from "./lib/content";

export default function Home() {
  const latest = posts.slice(0, 3);

  return (
    <main>
      <SiteHeader />
      <div className="home-column shell">
      <section className="intro">
        <p>
          Two friends bringing their strange ideas and thoughts to life.
        </p>
      </section>

      <section id="about-us" className="about-us">
        <h2>About us</h2>
        <p>
          We've been friends since the first day we set foot on "campus" at NYU. 
          Since then, we've worked closely together before in many capacities: 
          NYU Blockchain & Fintech, Coinbase, and now at Artemis. 
          One of us (Anish) is an aspiring Product Manager/Product Engineer obsessed with building products people love, approaching problems with technical depth and intention.
          One of us (Shreyaas) is an aspiring AI Engineer/Researcher obsessed with understanding Artifical Intelligence at a granular level and using it as a tool to unlock the secrets of the universe.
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
        <p>Building an agent-to-agent communication framework.</p>
      </section>
      </div>
      <SiteFooter />
    </main>
  );
}
