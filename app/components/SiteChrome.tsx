export function SiteHeader() {
  return (
    <header className="site-header shell">
      <a className="wordmark" href="/" aria-label="Shreyaas and Anish, home">
        S<span className="wordmark-dot">•</span>A
      </a>
      <nav aria-label="Primary navigation">
        <a href="/">Index</a>
        <a href="/writings">Writings</a>
        <a href="/shreyaas">Shreyaas</a>
        <a href="/anish">Anish</a>
      </nav>
      <div className="availability label"><i /> Building in public</div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer shell">
      <div className="footer-mark">S/A</div>
      <p>Things made together,<br />and apart.</p>
      <div className="footer-links label">
        <a href="mailto:hello@example.com">Email ↗</a>
        <a href="/writings">Archive ↗</a>
        <span>© {new Date().getFullYear()}</span>
      </div>
    </footer>
  );
}
