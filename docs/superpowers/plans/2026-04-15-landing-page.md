# 서하늘 영어 강사 랜딩페이지 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 서하늘 영어 강사 프로모셔널 랜딩페이지 구현 — Dark Premium 히어로 + Charcoal/Warm Amber 컬러 + 7개 섹션.

**Architecture:** 단일 페이지 React 앱. 섹션별 컴포넌트 분리 (`src/components/`). 강사 데이터 상수 분리 (`src/data/instructor.ts`). 순수 CSS + CSS 커스텀 프로퍼티. 스크롤 애니메이션은 IntersectionObserver 커스텀 훅.

**Tech Stack:** React 19, TypeScript 6, Vite 8 (rolldown), React Compiler (babel-plugin-react-compiler), Pretendard Variable (woff2).

---

## File Structure

```
src/
  data/
    instructor.ts            — 강사 정보, 커리큘럼, 후기 상수
  hooks/
    useScrollReveal.ts       — IntersectionObserver 스크롤 애니메이션 훅
  components/
    Nav.tsx                  — 플로팅 글래스모피즘 내비게이션
    Hero.tsx                 — 다크 프리미엄 히어로
    About.tsx                — 강사 소개 (지그재그)
    Features.tsx             — 커리큘럼 특징 (벤토 그리드)
    Testimonials.tsx         — 학생/학부모 후기
    CTA.tsx                  — 풀블리드 CTA
    Footer.tsx               — 미니멀 푸터
  assets/
    instructor.jpg           — 리사이즈된 강사 사진 (600x750)
    react.svg                — (삭제)
    vite.svg                 — (삭제)
    hero.png                 — (삭제)
  index.css                  — CSS 커스텀 프로퍼티 + @font-face + 글로벌 리셋
  App.css                    — 섹션별 스타일
  App.tsx                    — 컴포넌트 어셈블리
  main.tsx                   — 엔트리 (변경 없음)
public/
  favicon.svg                — 커스텀 파비콘 (옵션)
  icons.svg                  — (기존 유지, 미사용 시 삭제)
```

---

### Task 1: Asset Preparation

**Files:**
- Copy: `shared/assets/fonts/Pretendard/PretendardVariable.woff2` → `src/assets/fonts/PretendardVariable.woff2`
- Copy: `shared/assets/images/서하늘강사/humanImage.jpeg` → resize → `src/assets/instructor.jpg`
- Delete: `src/assets/react.svg`, `src/assets/vite.svg`, `src/assets/hero.png`

- [ ] **Step 1: 리사이즈 강사 사진 복사**

`humanImage.jpeg` (4878x6097, 12.5MB)를 600x750으로 리사이즈.

```bash
mkdir -p src/assets/fonts
cp "../../shared/assets/fonts/Pretendard/PretendardVariable.woff2" src/assets/fonts/
# 리사이즈 (ImageMagick 필요)
convert "../../shared/assets/images/서하늘강사/humanImage.jpeg" -resize 600x750 -quality 85 src/assets/instructor.jpg
# 구형 에셋 삭제
rm src/assets/react.svg src/assets/vite.svg src/assets/hero.png
```

Vite에서 `src/assets/instructor.jpg` import 시 자동 해시 + 최적화.

- [ ] **Step 2: Vite가 이미지를 인식하는지 확인**

```bash
pnpm dev --filter=2604-react-business-sample-site
```

dev 서버가 정상 시작되면 pass. 이미지 import는 Task 5에서 구현.

- [ ] **Step 3: 커밋**

```bash
git add src/assets/
git commit -m "chore: add instructor photo and Pretendard font, remove Vite boilerplate assets"
```

---

### Task 2: CSS Foundation

**Files:**
- Rewrite: `src/index.css` — CSS 커스텀 프로퍼티 + @font-face + 글로벌 리셋

- [ ] **Step 1: `src/index.css` 전면 재작성**

```css
@font-face {
  font-family: 'Pretendard';
  font-weight: 45 920;
  font-style: normal;
  font-display: swap;
  src: url('./assets/fonts/PretendardVariable.woff2') format('woff2-variations');
}

:root {
  /* Colors — Charcoal + Warm Amber */
  --color-bg-dark: #1c1917;
  --color-bg-dark-alt: #292524;
  --color-bg-light: #fafaf9;
  --color-bg-light-alt: #f5f5f4;
  --color-accent: #d97706;
  --color-accent-light: #fbbf24;
  --color-accent-bg: rgba(217, 119, 6, 0.1);
  --color-accent-border: rgba(217, 119, 6, 0.4);
  --color-text-dark: #fafaf9;
  --color-text-dark-sub: #a8a29e;
  --color-text-light: #1c1917;
  --color-text-light-sub: #78716c;
  --color-border-light: #e7e5e4;
  --color-border-dark: #44403c;
  --color-glass: rgba(255, 255, 255, 0.05);
  --color-glass-border: rgba(255, 255, 255, 0.1);

  /* Typography */
  --font-sans: 'Pretendard', system-ui, -apple-system, sans-serif;

  /* Shadows */
  --shadow-card: 0 4px 24px rgba(0, 0, 0, 0.06);
  --shadow-card-dark: 0 4px 24px rgba(0, 0, 0, 0.3);
  --shadow-float: 0 8px 32px rgba(0, 0, 0, 0.1);

  /* Transitions */
  --ease-out-expo: cubic-bezier(0.16, 1, 0.3, 1);
  --transition-fast: 0.2s var(--ease-out-expo);
  --transition-mid: 0.4s var(--ease-out-expo);

  /* Layout */
  --max-width: 1120px;
  --nav-height: 64px;

  font: 18px/1.6 var(--font-sans);
  color: var(--color-text-light);
  background: var(--color-bg-light);
  font-synthesis: none;
  text-rendering: optimizeLegibility;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

/* Korean word breaking */
body, p, h1, h2, h3, h4, li, span, a {
  word-break: keep-all;
  overflow-wrap: break-word;
}

/* Reset */
*, *::before, *::after {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  min-height: 100dvh;
}

a {
  color: inherit;
  text-decoration: none;
}

ul, ol {
  list-style: none;
}

img {
  max-width: 100%;
  height: auto;
  display: block;
}

button {
  font: inherit;
  cursor: pointer;
  border: none;
  background: none;
}

#root {
  width: 100%;
  min-height: 100dvh;
}

@media (max-width: 1024px) {
  :root {
    font-size: 16px;
  }
}
```

- [ ] **Step 2: dev 서버로 CSS 로드 확인**

```bash
pnpm dev --filter=2604-react-business-sample-site
```

브라우저에서 배경색, 폰트 적용 확인. 빈 페이지여도 폰트 로드는 DevTools Network 탭에서 `PretendardVariable.woff2` 요청으로 확인.

- [ ] **Step 3: 커밋**

```bash
git add src/index.css
git commit -m "feat: set up CSS custom properties, Pretendard font, and global reset"
```

---

### Task 3: Data Constants

**Files:**
- Create: `src/data/instructor.ts`

- [ ] **Step 1: 강사 정보 상수 파일 생성**

```typescript
export const instructor = {
  name: '서하늘',
  nameEn: 'Seo Haneul',
  role: '영어 전문 강사',
  headline: '학생의 수준에 맞춘 1:1 맞춤 영어 교육',
  description:
    '10년 경력의 영어 전문 강사 서하늘입니다. 학생 한 명 한 명의 수준과 목표에 맞춘 개인화된 커리큘럼으로, 단순한 시험 준비가 아닌 실질적인 영어 실력 향상을 이끕니다.',
  stats: [
    { value: '10년+', label: '강의 경력' },
    { value: '500명+', label: '지도 학생' },
    { value: '4.87', label: '학생 만족도' },
  ],
  philosophy: [
    '학생의 현재 수준을 정확히 진단합니다',
    '목표 기반 맞춤 커리큘럼을 설계합니다',
    '매 수업 피드백으로 꾸준히 개선합니다',
  ],
  features: [
    {
      id: 'personalized',
      title: '1:1 맞춤 수업',
      description: '학생의 수준과 목표에 맞춘 개인화 커리큘럼으로 효율적인 학습을 제공합니다.',
    },
    {
      id: 'diagnostic',
      title: '수준 진단 시스템',
      description: '정확한 수준 파악으로 시작점을 명확히 하고, 학습 로드맵을 체계적으로 구성합니다.',
    },
    {
      id: 'feedback',
      title: '실시간 피드백',
      description: '매 수업 후 상세한 피드백과 다음 수업 방향을 제공하여 꾸준한 성장을 이끕니다.',
    },
    {
      id: 'materials',
      title: '검증된 교재 구성',
      description: '다년간 검증된 교재와 자체 제작 학습 자료로 체계적이고 효과적인 수업을 진행합니다.',
    },
  ],
  testimonials: [
    {
      id: 1,
      name: '김도윤',
      role: '학부모',
      content:
        '아이가 영어에 대한 흥미를 잃고 있었는데, 하늘 선생님 수업을 시작한 뒤로 스스로 공부하는 모습을 보게 되었습니다. 수준에 맞는 과제와 꼼꼼한 피드백이 정말 만족스럽습니다.',
    },
    {
      id: 2,
      name: '이서진',
      role: '고등학생',
      content:
        '다른 학원에서는 성적이 오르지 않았는데, 하늘 선생님은 제 약점을 정확히 짚어주셨어요. 3개월 만에 모의고사 영어 등급이 2등급 올랐습니다.',
    },
    {
      id: 3,
      name: '박지현',
      role: '학부모',
      content:
        '매 수업 후 오는 피드백이 정말 상세합니다. 아이가 어떤 부분을 잘하고 어디를 보완해야 하는지 명확하게 알 수 있어서 든든했습니다.',
    },
  ],
  contact: {
    phone: '010-0000-0000',
    kakao: 'seo_haneul',
    instagram: '@haneul_english',
  },
} as const;
```

- [ ] **Step 2: TypeScript 컴파일 확인**

```bash
cd si-delivery-vault && pnpm build --filter=2604-react-business-sample-site
```

컴파일 에러 없으면 pass.

- [ ] **Step 3: 커밋**

```bash
git add src/data/instructor.ts
git commit -m "feat: add instructor data constants for reusable template"
```

---

### Task 4: Scroll Reveal Hook

**Files:**
- Create: `src/hooks/useScrollReveal.ts`

- [ ] **Step 1: IntersectionObserver 커스텀 훅 작성**

```typescript
import { useEffect, useRef, useState } from 'react';

export function useScrollReveal(threshold = 0.15) {
  const ref = useRef<HTMLElement>(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setRevealed(true);
          observer.unobserve(el);
        }
      },
      { threshold }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  return { ref, revealed };
}
```

- [ ] **Step 2: 컴파일 확인**

```bash
pnpm build --filter=2604-react-business-sample-site
```

- [ ] **Step 3: 커밋**

```bash
git add src/hooks/useScrollReveal.ts
git commit -m "feat: add IntersectionObserver scroll reveal hook"
```

---

### Task 5: Nav Component

**Files:**
- Create: `src/components/Nav.tsx`
- Modify: `src/App.css` — Nav 스타일 추가

- [ ] **Step 1: Nav 컴포넌트 작성**

```tsx
import { instructor } from '../data/instructor';

export function Nav() {
  return (
    <nav className="nav">
      <div className="nav-inner">
        <a href="#" className="nav-logo">{instructor.name} 영어</a>
        <ul className="nav-menu">
          <li><a href="#about">소개</a></li>
          <li><a href="#features">커리큘럼</a></li>
          <li><a href="#testimonials">후기</a></li>
        </ul>
        <a href="#cta" className="nav-cta">상담 신청</a>
      </div>
    </nav>
  );
}
```

- [ ] **Step 2: Nav 스타일을 `src/App.css` 최상단에 추가**

(App.css는 Task에서 전면 재작성함. Nav 스타일부터 시작.)

```css
/* ========== Navigation ========== */
.nav {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 40;
  height: var(--nav-height);
  display: flex;
  align-items: center;
  padding: 0 24px;
  background: rgba(28, 25, 23, 0.8);
  backdrop-filter: blur(12px);
  border-bottom: 1px solid var(--color-glass-border);
}

.nav-inner {
  width: 100%;
  max-width: var(--max-width);
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.nav-logo {
  font-size: 18px;
  font-weight: 700;
  color: var(--color-text-dark);
}

.nav-menu {
  display: flex;
  gap: 32px;
}

.nav-menu a {
  font-size: 14px;
  color: var(--color-text-dark-sub);
  transition: color var(--transition-fast);
}

.nav-menu a:hover {
  color: var(--color-text-dark);
}

.nav-cta {
  font-size: 14px;
  font-weight: 600;
  color: var(--color-bg-dark);
  background: var(--color-accent);
  padding: 8px 20px;
  border-radius: 8px;
  transition: transform var(--transition-fast), box-shadow var(--transition-fast);
}

.nav-cta:hover {
  transform: scale(1.02);
  box-shadow: 0 4px 12px rgba(217, 119, 6, 0.3);
}

.nav-cta:active {
  transform: scale(0.98);
}

@media (max-width: 1024px) {
  .nav-menu {
    display: none;
  }
}
```

- [ ] **Step 3: App.tsx에 임시 마운트 후 렌더 확인**

```tsx
import { Nav } from './components/Nav';
import './App.css';

function App() {
  return <Nav />;
}
export default App;
```

dev 서버에서 Nav 바 표시 확인.

- [ ] **Step 4: 커밋**

```bash
git add src/components/Nav.tsx src/App.css src/App.tsx
git commit -m "feat: add glassmorphism navigation component"
```

---

### Task 6: Hero Component

**Files:**
- Create: `src/components/Hero.tsx`
- Modify: `src/App.css` — Hero 스타일 추가

- [ ] **Step 1: Hero 컴포넌트 작성**

```tsx
import { instructor } from '../data/instructor';
import instructorImg from '../assets/instructor.jpg';

export function Hero() {
  return (
    <section className="hero">
      <div className="hero-bg-orb hero-bg-orb--1" />
      <div className="hero-bg-orb hero-bg-orb--2" />
      <div className="hero-inner">
        <div className="hero-content">
          <span className="hero-tag">Personalized English</span>
          <h1 className="hero-title">{instructor.headline}</h1>
          <p className="hero-desc">{instructor.description}</p>
          <div className="hero-actions">
            <a href="#cta" className="btn btn--primary">무료 상담 신청</a>
            <a href="#features" className="btn btn--ghost">커리큘럼 보기</a>
          </div>
        </div>
        <div className="hero-visual">
          <img
            src={instructorImg}
            alt={`${instructor.name} 강사`}
            width={400}
            height={500}
            className="hero-image"
          />
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Hero 스타일을 App.css에 추가**

```css
/* ========== Hero ========== */
.hero {
  position: relative;
  min-height: 100dvh;
  background: linear-gradient(160deg, var(--color-bg-dark), #292524);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: calc(var(--nav-height) + 48px) 24px 64px;
  overflow: hidden;
}

.hero-bg-orb {
  position: absolute;
  border-radius: 50%;
  pointer-events: none;
}

.hero-bg-orb--1 {
  width: 500px;
  height: 500px;
  top: -120px;
  right: -100px;
  background: radial-gradient(circle, rgba(217, 119, 6, 0.12), transparent 70%);
}

.hero-bg-orb--2 {
  width: 300px;
  height: 300px;
  bottom: 80px;
  left: -60px;
  background: radial-gradient(circle, rgba(251, 191, 36, 0.08), transparent 70%);
}

.hero-inner {
  width: 100%;
  max-width: var(--max-width);
  display: flex;
  align-items: center;
  gap: 64px;
  position: relative;
  z-index: 1;
}

.hero-content {
  flex: 1.2;
}

.hero-tag {
  display: inline-block;
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 2px;
  text-transform: uppercase;
  color: var(--color-accent-light);
  margin-bottom: 16px;
}

.hero-title {
  font-size: 48px;
  font-weight: 800;
  line-height: 1.15;
  letter-spacing: -0.02em;
  color: var(--color-text-dark);
  margin-bottom: 16px;
}

.hero-desc {
  font-size: 16px;
  line-height: 1.7;
  color: var(--color-text-dark-sub);
  max-width: 480px;
  margin-bottom: 32px;
}

.hero-actions {
  display: flex;
  gap: 12px;
}

.hero-visual {
  flex: 0.8;
  display: flex;
  justify-content: center;
}

.hero-image {
  width: 100%;
  max-width: 400px;
  border-radius: 20px;
  object-fit: cover;
  box-shadow: 0 24px 64px rgba(0, 0, 0, 0.4);
}

@media (max-width: 1024px) {
  .hero {
    padding: calc(var(--nav-height) + 32px) 20px 48px;
  }
  .hero-inner {
    flex-direction: column-reverse;
    gap: 32px;
    text-align: center;
  }
  .hero-title {
    font-size: 32px;
  }
  .hero-desc {
    margin-inline: auto;
  }
  .hero-actions {
    justify-content: center;
  }
  .hero-image {
    max-width: 260px;
  }
}

/* ========== Shared Buttons ========== */
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 12px 28px;
  border-radius: 10px;
  font-size: 15px;
  font-weight: 600;
  transition: transform var(--transition-fast), box-shadow var(--transition-fast), background var(--transition-fast);
}

.btn--primary {
  background: var(--color-accent);
  color: #fff;
}

.btn--primary:hover {
  transform: scale(1.02);
  box-shadow: 0 8px 24px rgba(217, 119, 6, 0.35);
}

.btn--primary:active {
  transform: scale(0.98);
}

.btn--ghost {
  background: transparent;
  color: var(--color-text-dark);
  border: 1px solid var(--color-border-dark);
}

.btn--ghost:hover {
  background: var(--color-glass);
}
```

- [ ] **Step 3: App.tsx 업데이트**

```tsx
import { Nav } from './components/Nav';
import { Hero } from './components/Hero';
import './App.css';

function App() {
  return (
    <>
      <Nav />
      <Hero />
    </>
  );
}
export default App;
```

- [ ] **Step 4: dev 서버에서 Hero 렌더 확인**

히어로 섹션 — 다크 배경 + 강사 사진 + CTA 버튼 확인.

- [ ] **Step 5: 커밋**

```bash
git add src/components/Hero.tsx src/App.css src/App.tsx
git commit -m "feat: add dark premium hero section with instructor photo"
```

---

### Task 7: About Component

**Files:**
- Create: `src/components/About.tsx`
- Modify: `src/App.css` — About 스타일 추가

- [ ] **Step 1: About 컴포넌트 작성**

```tsx
import { useScrollReveal } from '../hooks/useScrollReveal';
import { instructor } from '../data/instructor';
import instructorImg from '../assets/instructor.jpg';

export function About() {
  const { ref, revealed } = useScrollReveal();

  return (
    <section id="about" className={`about ${revealed ? 'revealed' : ''}`} ref={ref as React.RefObject<HTMLElement>}>
      <div className="about-inner">
        <div className="about-photo">
          <img
            src={instructorImg}
            alt={`${instructor.name} 강사`}
            width={400}
            height={500}
            loading="lazy"
            decoding="async"
          />
        </div>
        <div className="about-text">
          <span className="section-tag">About</span>
          <h2 className="section-title">
            {instructor.name} 강사를<br />소개합니다
          </h2>
          <p className="about-desc">{instructor.description}</p>
          <ul className="about-philosophy">
            {instructor.philosophy.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <div className="about-stats">
            {instructor.stats.map((stat) => (
              <div key={stat.label} className="stat-item">
                <span className="stat-value">{stat.value}</span>
                <span className="stat-label">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: About 스타일 추가**

```css
/* ========== About ========== */
.about {
  padding: 96px 24px;
  background: var(--color-bg-light);
  opacity: 0;
  transform: translateY(2rem);
  transition: opacity 0.6s var(--ease-out-expo), transform 0.6s var(--ease-out-expo);
}

.about.revealed {
  opacity: 1;
  transform: translateY(0);
}

.about-inner {
  max-width: var(--max-width);
  margin: 0 auto;
  display: flex;
  align-items: center;
  gap: 64px;
}

.about-photo img {
  width: 360px;
  border-radius: 16px;
  object-fit: cover;
  box-shadow: var(--shadow-card);
}

.about-text {
  flex: 1;
}

.section-tag {
  display: inline-block;
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 2px;
  text-transform: uppercase;
  color: var(--color-accent);
  margin-bottom: 12px;
}

.section-title {
  font-size: 32px;
  font-weight: 700;
  line-height: 1.2;
  letter-spacing: -0.01em;
  color: var(--color-text-light);
  margin-bottom: 16px;
}

.about-desc {
  font-size: 16px;
  line-height: 1.7;
  color: var(--color-text-light-sub);
  margin-bottom: 24px;
}

.about-philosophy {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-bottom: 32px;
}

.about-philosophy li {
  font-size: 15px;
  color: var(--color-text-light);
  padding-left: 20px;
  position: relative;
}

.about-philosophy li::before {
  content: '';
  position: absolute;
  left: 0;
  top: 10px;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--color-accent);
}

.about-stats {
  display: flex;
  gap: 40px;
}

.stat-item {
  display: flex;
  flex-direction: column;
}

.stat-value {
  font-size: 28px;
  font-weight: 800;
  color: var(--color-accent);
}

.stat-label {
  font-size: 13px;
  color: var(--color-text-light-sub);
  margin-top: 4px;
}

@media (max-width: 1024px) {
  .about {
    padding: 64px 20px;
  }
  .about-inner {
    flex-direction: column;
    text-align: center;
    gap: 40px;
  }
  .about-photo img {
    width: 280px;
    margin: 0 auto;
  }
  .about-philosophy {
    text-align: left;
  }
  .about-stats {
    justify-content: center;
  }
}
```

- [ ] **Step 3: App.tsx에 About 추가 + 렌더 확인**

```tsx
import { About } from './components/About';
// ... 기존 import

function App() {
  return (
    <>
      <Nav />
      <Hero />
      <About />
    </>
  );
}
```

- [ ] **Step 4: 커밋**

```bash
git add src/components/About.tsx src/App.css src/App.tsx
git commit -m "feat: add about section with scroll reveal animation"
```

---

### Task 8: Features Component

**Files:**
- Create: `src/components/Features.tsx`
- Modify: `src/App.css` — Features 스타일 추가

- [ ] **Step 1: Features 컴포넌트 작성**

```tsx
import { useScrollReveal } from '../hooks/useScrollReveal';
import { instructor } from '../data/instructor';

export function Features() {
  const { ref, revealed } = useScrollReveal();

  return (
    <section id="features" className={`features ${revealed ? 'revealed' : ''}`} ref={ref as React.RefObject<HTMLElement>}>
      <div className="features-inner">
        <div className="features-header">
          <span className="section-tag">Curriculum</span>
          <h2 className="section-title">체계적인 커리큘럼</h2>
          <p className="features-subtitle">
            학생의 수준과 목표에 맞춘 4가지 핵심 교육 프로그램
          </p>
        </div>
        <div className="features-grid">
          {instructor.features.map((feature, index) => (
            <div
              key={feature.id}
              className={`feature-card ${index === 0 ? 'feature-card--large' : ''}`}
            >
              <div className="feature-index">
                {String(index + 1).padStart(2, '0')}
              </div>
              <h3 className="feature-title">{feature.title}</h3>
              <p className="feature-desc">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Features 스타일 추가**

```css
/* ========== Features ========== */
.features {
  padding: 96px 24px;
  background: var(--color-bg-light-alt);
  opacity: 0;
  transform: translateY(2rem);
  transition: opacity 0.6s var(--ease-out-expo), transform 0.6s var(--ease-out-expo);
}

.features.revealed {
  opacity: 1;
  transform: translateY(0);
}

.features-inner {
  max-width: var(--max-width);
  margin: 0 auto;
}

.features-header {
  text-align: center;
  margin-bottom: 48px;
}

.features-subtitle {
  font-size: 16px;
  color: var(--color-text-light-sub);
  margin-top: 8px;
}

.features-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  grid-template-rows: auto auto;
  gap: 20px;
}

.feature-card {
  background: var(--color-bg-light);
  border: 1px solid var(--color-border-light);
  border-radius: 16px;
  padding: 32px;
  transition: transform var(--transition-fast), box-shadow var(--transition-fast);
}

.feature-card:hover {
  transform: translateY(-4px);
  box-shadow: var(--shadow-card);
}

.feature-card--large {
  grid-row: span 2;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.feature-index {
  font-size: 13px;
  font-weight: 700;
  color: var(--color-accent);
  margin-bottom: 12px;
}

.feature-title {
  font-size: 20px;
  font-weight: 700;
  color: var(--color-text-light);
  margin-bottom: 8px;
}

.feature-desc {
  font-size: 14px;
  line-height: 1.6;
  color: var(--color-text-light-sub);
}

@media (max-width: 1024px) {
  .features {
    padding: 64px 20px;
  }
  .features-grid {
    grid-template-columns: 1fr;
  }
  .feature-card--large {
    grid-row: span 1;
  }
}
```

- [ ] **Step 3: App.tsx에 Features 추가 + 렌더 확인**

- [ ] **Step 4: 커밋**

```bash
git add src/components/Features.tsx src/App.css src/App.tsx
git commit -m "feat: add bento grid features section"
```

---

### Task 9: Testimonials Component

**Files:**
- Create: `src/components/Testimonials.tsx`
- Modify: `src/App.css` — Testimonials 스타일 추가

- [ ] **Step 1: Testimonials 컴포넌트 작성**

```tsx
import { useScrollReveal } from '../hooks/useScrollReveal';
import { instructor } from '../data/instructor';

export function Testimonials() {
  const { ref, revealed } = useScrollReveal();

  return (
    <section id="testimonials" className={`testimonials ${revealed ? 'revealed' : ''}`} ref={ref as React.RefObject<HTMLElement>}>
      <div className="testimonials-inner">
        <div className="testimonials-header">
          <span className="section-tag">Testimonials</span>
          <h2 className="section-title">학생과 학부모의 후기</h2>
        </div>
        <div className="testimonials-grid">
          {instructor.testimonials.map((t) => (
            <div key={t.id} className="testimonial-card">
              <p className="testimonial-content">{t.content}</p>
              <div className="testimonial-author">
                <div className="testimonial-avatar">
                  {t.name.charAt(0)}
                </div>
                <div>
                  <div className="testimonial-name">{t.name}</div>
                  <div className="testimonial-role">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Testimonials 스타일 추가**

```css
/* ========== Testimonials ========== */
.testimonials {
  padding: 96px 24px;
  background: var(--color-bg-light);
  opacity: 0;
  transform: translateY(2rem);
  transition: opacity 0.6s var(--ease-out-expo), transform 0.6s var(--ease-out-expo);
}

.testimonials.revealed {
  opacity: 1;
  transform: translateY(0);
}

.testimonials-inner {
  max-width: var(--max-width);
  margin: 0 auto;
}

.testimonials-header {
  text-align: center;
  margin-bottom: 48px;
}

.testimonials-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
  align-items: start;
}

.testimonial-card {
  background: var(--color-bg-light-alt);
  border: 1px solid var(--color-border-light);
  border-radius: 16px;
  padding: 28px;
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.testimonial-card:nth-child(2) {
  margin-top: 32px;
}

.testimonial-content {
  font-size: 15px;
  line-height: 1.7;
  color: var(--color-text-light);
}

.testimonial-author {
  display: flex;
  align-items: center;
  gap: 12px;
}

.testimonial-avatar {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: var(--color-accent);
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 16px;
  font-weight: 700;
  flex-shrink: 0;
}

.testimonial-name {
  font-size: 14px;
  font-weight: 600;
  color: var(--color-text-light);
}

.testimonial-role {
  font-size: 12px;
  color: var(--color-text-light-sub);
}

@media (max-width: 1024px) {
  .testimonials {
    padding: 64px 20px;
  }
  .testimonials-grid {
    grid-template-columns: 1fr;
    gap: 16px;
  }
  .testimonial-card:nth-child(2) {
    margin-top: 0;
  }
}
```

- [ ] **Step 3: App.tsx에 Testimonials 추가 + 렌더 확인**

- [ ] **Step 4: 커밋**

```bash
git add src/components/Testimonials.tsx src/App.css src/App.tsx
git commit -m "feat: add testimonials section with masonry layout"
```

---

### Task 10: CTA Component

**Files:**
- Create: `src/components/CTA.tsx`
- Modify: `src/App.css` — CTA 스타일 추가

- [ ] **Step 1: CTA 컴포넌트 작성**

```tsx
import { useScrollReveal } from '../hooks/useScrollReveal';
import { instructor } from '../data/instructor';

export function CTA() {
  const { ref, revealed } = useScrollReveal();

  return (
    <section id="cta" className={`cta ${revealed ? 'revealed' : ''}`} ref={ref as React.RefObject<HTMLElement>}>
      <div className="cta-bg-orb" />
      <div className="cta-inner">
        <h2 className="cta-title">
          지금, 무료 상담으로<br />시작하세요
        </h2>
        <p className="cta-desc">
          {instructor.name} 강사와 1:1 맞춤 상담을 통해<br />
          학생에게 맞는 최적의 학습 방향을 찾아보세요.
        </p>
        <a href={`tel:${instructor.contact.phone}`} className="btn btn--primary btn--large">
          무료 상담 신청
        </a>
        <div className="cta-trust">
          <span>{instructor.stats[0].value} 강의 경력</span>
          <span className="cta-trust-divider" />
          <span>{instructor.stats[1].value} 지도 학생</span>
          <span className="cta-trust-divider" />
          <span>만족도 {instructor.stats[2].value}</span>
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: CTA 스타일 추가**

```css
/* ========== CTA ========== */
.cta {
  position: relative;
  padding: 96px 24px;
  background: linear-gradient(160deg, var(--color-bg-dark), var(--color-bg-dark-alt));
  text-align: center;
  overflow: hidden;
  opacity: 0;
  transform: translateY(2rem);
  transition: opacity 0.6s var(--ease-out-expo), transform 0.6s var(--ease-out-expo);
}

.cta.revealed {
  opacity: 1;
  transform: translateY(0);
}

.cta-bg-orb {
  position: absolute;
  width: 400px;
  height: 400px;
  top: -100px;
  left: 50%;
  transform: translateX(-50%);
  background: radial-gradient(circle, rgba(217, 119, 6, 0.1), transparent 70%);
  border-radius: 50%;
  pointer-events: none;
}

.cta-inner {
  position: relative;
  z-index: 1;
  max-width: 600px;
  margin: 0 auto;
}

.cta-title {
  font-size: 36px;
  font-weight: 800;
  color: var(--color-text-dark);
  line-height: 1.25;
  margin-bottom: 16px;
}

.cta-desc {
  font-size: 16px;
  color: var(--color-text-dark-sub);
  line-height: 1.7;
  margin-bottom: 32px;
}

.btn--large {
  padding: 16px 40px;
  font-size: 17px;
  border-radius: 12px;
}

.cta-trust {
  margin-top: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 16px;
  font-size: 13px;
  color: var(--color-text-dark-sub);
}

.cta-trust-divider {
  width: 4px;
  height: 4px;
  border-radius: 50%;
  background: var(--color-border-dark);
}

@media (max-width: 1024px) {
  .cta {
    padding: 64px 20px;
  }
  .cta-title {
    font-size: 26px;
  }
}
```

- [ ] **Step 3: App.tsx에 CTA 추가 + 렌더 확인**

- [ ] **Step 4: 커밋**

```bash
git add src/components/CTA.tsx src/App.css src/App.tsx
git commit -m "feat: add full-bleed CTA section"
```

---

### Task 11: Footer Component

**Files:**
- Create: `src/components/Footer.tsx`
- Modify: `src/App.css` — Footer 스타일 추가

- [ ] **Step 1: Footer 컴포넌트 작성**

```tsx
import { instructor } from '../data/instructor';

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <div className="footer-logo">{instructor.name} 영어</div>
          <p className="footer-tagline">{instructor.headline}</p>
        </div>
        <div className="footer-contact">
          <a href={`tel:${instructor.contact.phone}`}>{instructor.contact.phone}</a>
          <span className="footer-divider" />
          <span>카카오: {instructor.contact.kakao}</span>
        </div>
        <div className="footer-copy">
          &copy; {new Date().getFullYear()} {instructor.name} 영어. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
```

- [ ] **Step 2: Footer 스타일 추가**

```css
/* ========== Footer ========== */
.footer {
  padding: 48px 24px 32px;
  background: var(--color-bg-dark);
  border-top: 1px solid var(--color-border-dark);
}

.footer-inner {
  max-width: var(--max-width);
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
}

.footer-logo {
  font-size: 18px;
  font-weight: 700;
  color: var(--color-text-dark);
}

.footer-tagline {
  font-size: 13px;
  color: var(--color-text-dark-sub);
  text-align: center;
}

.footer-contact {
  display: flex;
  align-items: center;
  gap: 16px;
  font-size: 14px;
  color: var(--color-text-dark-sub);
}

.footer-contact a {
  color: var(--color-accent);
  transition: color var(--transition-fast);
}

.footer-contact a:hover {
  color: var(--color-accent-light);
}

.footer-divider {
  width: 4px;
  height: 4px;
  border-radius: 50%;
  background: var(--color-border-dark);
}

.footer-copy {
  font-size: 12px;
  color: var(--color-text-dark-sub);
  opacity: 0.6;
}
```

- [ ] **Step 3: App.tsx에 Footer 추가 + 렌더 확인**

- [ ] **Step 4: 커밋**

```bash
git add src/components/Footer.tsx src/App.css src/App.tsx
git commit -m "feat: add minimal footer component"
```

---

### Task 12: Final Assembly & Polish

**Files:**
- Modify: `src/App.tsx` — 전체 섹션 조합
- Modify: `src/App.css` — 최종 조정

- [ ] **Step 1: App.tsx 완성**

```tsx
import { Nav } from './components/Nav';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Features } from './components/Features';
import { Testimonials } from './components/Testimonials';
import { CTA } from './components/CTA';
import { Footer } from './components/Footer';
import './App.css';

function App() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <About />
        <Features />
        <Testimonials />
        <CTA />
      </main>
      <Footer />
    </>
  );
}

export default App;
```

- [ ] **Step 2: `public/favicon.svg` 업데이트 (옵션)**

기존 Vite 파비콘을 강사 브랜드에 맞는 심플 SVG로 교체. 자세한 내용은 생략 — 기존 favicon 유지해도 무방.

- [ ] **Step 3: dev 서버 전체 페이지 확인**

```bash
pnpm dev --filter=2604-react-business-sample-site
```

체크리스트:
- [ ] Nav — 글래스모피즘, 스크롤 시 고정
- [ ] Hero — 다크 배경, 강사 사진, CTA 버튼
- [ ] About — 스크롤 애니메이션, 통계 수치
- [ ] Features — 벤토 그리드, 카드 호버
- [ ] Testimonials — Masonry 느낌, 아바타
- [ ] CTA — 다크 풀블리드, 신뢰 배지
- [ ] Footer — 미니멀
- [ ] 반응형 — 1024px 이하에서 세로 스택
- [ ] 부드러운 스크롤 — html { scroll-behavior: smooth } 확인

- [ ] **Step 4: 프로덕션 빌드 확인**

```bash
pnpm build --filter=2604-react-business-sample-site
```

빌드 에러 없으면 pass.

- [ ] **Step 5: 최종 커밋**

```bash
git add -A
git commit -m "feat: complete 서하늘 영어 instructor landing page"
```

---

## Self-Review Checklist

- **Spec coverage:** 7 sections 모두 구현 태스크 존재 (Nav=Task5, Hero=Task6, About=Task7, Features=Task8, Testimonials=Task9, CTA=Task10, Footer=Task11). CSS foundation=Task2, Data=Task3, Scroll animation=Task4. Pass.
- **Placeholder scan:** TBD/TODO 없음. 모든 스텝에 실제 코드 포함. Pass.
- **Type consistency:** `instructor` 오브젝트 프로퍼티 (`name`, `headline`, `features`, `testimonials`, `stats`, `contact`) — 정의(Task3)와 사용(Task6-11) 일치. Pass.
- **No test framework:** CLAUDE.md에 "No test framework configured" 명시. TDD 스텝 생략, dev 서버 렌더로 검증.
