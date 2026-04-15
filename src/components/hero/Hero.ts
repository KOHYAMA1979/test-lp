import './hero.css';

export function renderHero(): string {
  return `
    <section class="hero" aria-labelledby="hero-heading">
      <div class="container">
        <p class="hero__label reveal">Portfolio</p>
        <h1 class="hero__heading reveal" id="hero-heading">
          Design &amp;<br>Development
        </h1>
        <p class="hero__sub reveal">
          UI/UX デザインとフロントエンド開発。<br>
          シンプルで機能的なプロダクトをつくります。
        </p>
        <div class="hero__actions reveal">
          <a href="#works" class="btn btn--primary">Works を見る</a>
          <a href="#contact" class="btn btn--ghost">連絡する</a>
        </div>
        <div class="hero__scroll" aria-hidden="true">
          <span class="hero__scroll-line"></span>
          Scroll
        </div>
      </div>
    </section>
  `;
}
