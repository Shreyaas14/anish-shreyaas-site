export function SiteHeader() {
  return (
    <header className="site-header shell">
      <a className="wordmark" href="/" aria-label="Shreyaas and Anish, home">
        <span className="color-mark" aria-hidden="true"><i /><i /><i /><i /></span>
        <span>shreyaas &amp; anish</span>
      </a>
      <nav aria-label="Primary navigation">
        <a href="/">Index</a>
        <a href="/writings">Writings</a>
        <a href="/shreyaas">Shreyaas</a>
        <a href="/anish">Anish</a>
      </nav>
      <div className="availability">new york / internet</div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer shell">
      <span>shreyaas &amp; anish</span>
      <span>things made together, and apart.</span>
      <span>© {new Date().getFullYear()}</span>
    </footer>
  );
}
