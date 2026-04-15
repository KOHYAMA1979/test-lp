import './about.css';

const SKILLS = [
  'HTML / CSS', 'JavaScript', 'TypeScript', 'React', 'Node.js',
  'Figma', 'UI Design', 'Accessibility',
];

export function renderAbout(): string {
  const skillTags = SKILLS
    .map((s) => `<span class="about__skill-tag">${s}</span>`)
    .join('');

  return `
    <section class="about" id="about" aria-labelledby="about-heading">
      <div class="container">
        <div class="about__grid">
          <div class="reveal">
            <p class="about__label">About</p>
            <h2 class="about__heading" id="about-heading">
              About Me
            </h2>
          </div>
          <div class="reveal">
            <div class="about__body">
              <p>
                フロントエンドエンジニア / UIデザイナー。
                シンプルで使いやすいデジタル体験をつくることに情熱を持っています。
              </p>
              <p>
                パフォーマンスとアクセシビリティを重視した
                プロダクト開発が得意です。
              </p>
            </div>
            <div class="about__skills">${skillTags}</div>
          </div>
        </div>
      </div>
    </section>
  `;
}
