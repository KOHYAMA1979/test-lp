import './footer.css';

export function renderFooter(): string {
  const year = new Date().getFullYear();
  return `
    <footer class="footer" role="contentinfo">
      <div class="container">
        <div class="footer__inner">
          <p class="footer__copy">© ${year} Your Name. All rights reserved.</p>
          <nav class="footer__nav" aria-label="Footer navigation">
            <a href="#about"   class="footer__nav-link">About</a>
            <a href="#works"   class="footer__nav-link">Works</a>
            <a href="#contact" class="footer__nav-link">Contact</a>
          </nav>
        </div>
      </div>
    </footer>
  `;
}
