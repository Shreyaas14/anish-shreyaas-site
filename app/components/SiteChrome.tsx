export function SiteHeader() {
  return (
    <header className="site-header shell">
      <a className="wordmark" href="/" aria-label="Anish and Shreyaas, home">
        <span>anish &amp; shreyaas</span>
      </a>
      <nav aria-label="Primary navigation">
        <a href="/">Index</a>
        <a href="/#about-us">About us</a>
        <a href="/writings">Writings</a>
        <a href="/anish">Anish</a>
        <a href="/shreyaas">Shreyaas</a>
      </nav>
      <div className="availability">new york / internet</div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer shell">
      <span>made on the internet</span>
      <span>things made together, and apart.</span>
      <span>© {new Date().getFullYear()}</span>
    </footer>
  );
}
