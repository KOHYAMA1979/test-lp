import './styles/global.css';
import './styles/components.css';

import { renderHero }    from './components/hero/Hero';
import { renderAbout }   from './components/about/About';
import { renderWorks }   from './components/works/Works';
import { renderContact } from './components/contact/Contact';
import { renderFooter }  from './components/footer/Footer';
import { initScrollReveal } from './lib/scroll-reveal';

function renderHeader(): string {
  return `
    <header class="site-header" role="banner" id="site-header">
      <div class="container">
        <div class="site-header__inner">
          <a href="/" class="site-header__logo" aria-label="Home">YourName</a>
          <nav class="site-header__nav" aria-label="Main navigation">
            <a href="#about"   class="site-header__nav-link">About</a>
            <a href="#works"   class="site-header__nav-link">Works</a>
            <a href="#contact" class="site-header__nav-link">Contact</a>
            <a href="#contact" class="btn btn--primary">Hire Me</a>
          </nav>
        </div>
      </div>
    </header>
  `;
}

function initStickyHeader(): void {
  const header = document.getElementById('site-header');
  if (!header) return;

  const sentinel = document.createElement('div');
  sentinel.style.cssText = 'position:absolute;top:64px;height:1px;pointer-events:none;';
  document.body.prepend(sentinel);

  const observer = new IntersectionObserver(
    ([entry]) => {
      header.classList.toggle('is-scrolled', !entry.isIntersecting);
    },
    { threshold: 0 }
  );
  observer.observe(sentinel);
}

function mount(): void {
  const app = document.getElementById('app');
  if (!app) return;

  app.innerHTML = [
    renderHeader(),
    '<main>',
    renderHero(),
    renderAbout(),
    renderWorks(),
    renderContact(),
    '</main>',
    renderFooter(),
  ].join('');

  initScrollReveal();
  initStickyHeader();
}

mount();
