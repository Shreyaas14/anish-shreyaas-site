import { notFound } from "next/navigation";
import { Markdown } from "../../components/Markdown";
import { SiteFooter, SiteHeader } from "../../components/SiteChrome";
import { getPost, posts } from "../../lib/content";

export function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }));
}

export default async function WritingPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  return (
    <main>
      <SiteHeader />
      <article>
        <header className="article-head shell">
          <a href="/writings" className="back-link label">← Writings</a>
          <h1>{post.title}</h1>
          <p className="article-dek">{post.summary}</p>
          <div className="article-meta label">
            <span>{post.author}</span><span>{post.kind}</span><span>{post.date}</span><span>{post.readTime} read</span>
          </div>
        </header>
        <div className="article-grid shell section-rule">
          <aside className="article-aside label">
            <span>Note {String(posts.indexOf(post) + 1).padStart(2, "0")}</span>
            <span>Markdown rendered</span>
          </aside>
          <Markdown source={post.body} />
        </div>
      </article>
      <SiteFooter />
    </main>
  );
}
