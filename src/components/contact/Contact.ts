import './contact.css';

export function renderContact(): string {
  return `
    <section class="contact" id="contact" aria-labelledby="contact-heading">
      <div class="container">
        <div class="contact__grid">
          <div class="reveal">
            <p class="contact__label">Contact</p>
            <h2 class="contact__heading" id="contact-heading">
              一緒に<br>つくりましょう
            </h2>
            <p class="contact__sub">
              新しいプロジェクトや機会について、<br>
              お気軽にご連絡ください。
            </p>
          </div>
          <div class="reveal">
            <a href="mailto:hello@example.com" class="contact__email">
              hello@example.com
            </a>
            <div class="contact__links">
              <a href="https://github.com" class="contact__link" target="_blank" rel="noopener">
                <span class="contact__link-label">GitHub</span>
                <span>github.com/username</span>
              </a>
              <a href="https://twitter.com" class="contact__link" target="_blank" rel="noopener">
                <span class="contact__link-label">X</span>
                <span>@username</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}
