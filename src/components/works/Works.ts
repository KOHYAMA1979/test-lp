import './works.css';

interface Work {
  title: string;
  tag: string;
  year: string;
}

const WORKS: Work[] = [
  { title: 'E-Commerce Platform Redesign', tag: 'UI Design', year: '2024' },
  { title: 'SaaS Dashboard',              tag: 'Frontend',  year: '2024' },
  { title: 'Mobile App — Finance Tracker',tag: 'Design',    year: '2023' },
  { title: 'Component Library',           tag: 'Frontend',  year: '2023' },
  { title: 'Marketing Site',              tag: 'Frontend',  year: '2022' },
];

export function renderWorks(): string {
  const items = WORKS
    .map(
      (w, i) => `
        <li class="work-item reveal" tabindex="0" role="article">
          <span class="work-item__number">${String(i + 1).padStart(2, '0')}</span>
          <span class="work-item__title">${w.title}</span>
          <span class="work-item__meta">
            <span class="work-item__tag">${w.tag}</span>
            <span class="work-item__year">${w.year}</span>
          </span>
        </li>
      `
    )
    .join('');

  return `
    <section class="works" id="works" aria-labelledby="works-heading">
      <div class="container">
        <div class="works__header reveal">
          <div>
            <p class="works__label">Works</p>
            <h2 class="works__heading" id="works-heading">Selected Projects</h2>
          </div>
        </div>
        <ul class="works__list">${items}</ul>
      </div>
    </section>
  `;
}
