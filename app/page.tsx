import { SiteFooter, SiteHeader } from "./components/SiteChrome";
import { posts } from "./lib/content";

export default function Home() {
  const latest = posts.slice(0, 3);

  return (
    <main>
      <SiteHeader />
      <section className="hero shell" aria-labelledby="hero-title">
        <div className="hero-kicker label">
          <span>Independent practice</span>
          <span>New York / Everywhere</span>
        </div>
        <h1 id="hero-title" className="hero-title">
          <span>Shreyaas</span>
          <span className="hero-join">&amp;</span>
          <span>Anish</span>
        </h1>
        <div className="hero-foot">
          <p>
            Two people making useful, curious things across software, systems,
            and the occasional strange idea.
          </p>
          <a className="round-link" href="#about" aria-label="Scroll to about">
            ↓
          </a>
        </div>
      </section>

      <section id="about" className="about shell section-rule">
        <div className="section-index label">01 — About</div>
        <div className="about-copy">
          <p>
            We are Shreyaas and Anish: friends, builders, and frequent
            collaborators. This is the shared index of what we launch, learn,
            and leave in progress.
          </p>
          <div className="about-meta">
            <span>Software</span><span>Research</span><span>Experiments</span>
          </div>
        </div>
        <div className="orbit" aria-hidden="true">
          <span className="orbit-dot dot-a" />
          <span className="orbit-dot dot-b" />
          <span className="orbit-cross">+</span>
        </div>
      </section>

      <section className="latest shell section-rule">
        <div className="section-heading">
          <div className="section-index label">02 — Latest writings</div>
          <a className="text-link" href="/writings">View all ↗</a>
        </div>
        <div className="post-list">
          {latest.map((post, index) => (
            <a className="post-row" href={`/writings/${post.slug}`} key={post.slug}>
              <span className="post-number label">0{index + 1}</span>
              <span className="post-main">
                <span className="post-title">{post.title}</span>
                <span className="post-summary">{post.summary}</span>
              </span>
              <span className="post-meta label">
                {post.kind} · {post.author}
                <br />{post.date}
              </span>
              <span className="post-arrow" aria-hidden="true">↗</span>
            </a>
          ))}
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
