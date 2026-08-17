import { SiteFooter, SiteHeader } from "./components/SiteChrome";
import { posts } from "./lib/content";

export default function Home() {
  const latest = posts.slice(0, 3);

  return (
    <main>
      <SiteHeader />
      <div className="home-column shell">
      <section id="about" className="about" aria-labelledby="hero-title">
        <h1 id="hero-title">Shreyaas &amp; Anish</h1>
        <p>
          We are friends, builders, and frequent collaborators making useful,
          curious things across software, systems, and the occasional strange idea.
        </p>
        <p>
          This is a shared index of what we launch, learn, and leave in progress.
          You can also meet <a href="/shreyaas">Shreyaas</a> and <a href="/anish">Anish</a> separately.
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
