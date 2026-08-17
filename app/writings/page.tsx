import { SiteFooter, SiteHeader } from "../components/SiteChrome";
import { posts } from "../lib/content";
import { WritingsIndex } from "./WritingsIndex";

export default function WritingsPage() {
  return (
    <main>
      <SiteHeader />
      <section className="page-intro shell">
        <h1>Writings</h1>
        <p>Our field notes, findings, launches, and everything in between.</p>
      </section>
      <section className="shell writings-section">
        <WritingsIndex posts={posts} />
      </section>
      <SiteFooter />
    </main>
  );
}
