import { SiteFooter, SiteHeader } from "../components/SiteChrome";
import { posts } from "../lib/content";
import { WritingsIndex } from "./WritingsIndex";

export default function WritingsPage() {
  return (
    <main>
      <SiteHeader />
      <section className="page-intro shell">
        <div className="label">Archive / 2026</div>
        <h1>Writings</h1>
        <p>Launch notes, field notes, and ideas worth returning to.</p>
      </section>
      <section className="shell writings-section">
        <WritingsIndex posts={posts} />
      </section>
      <SiteFooter />
    </main>
  );
}
