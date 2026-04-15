# Business Context & Project Definition

## 1. Project Identity

- **Project Name**: Seo Haneul English Landing Page
- **Nature**: Promotional landing page for a mid-20s English instructor.
- **Scalability Goal**: Must serve as the foundational standard template for the "Education Domain". It must be highly reusable for other instructors, subjects, or brands by simply swapping out the data (must be preview-ready).

## 2. Target & Persona

- **Core Target**: Students (end-users) and Parents (decision-makers/buyers).
- **Client Persona**: A mid-20s instructor needing to build online credibility and context beyond a physical business card. Highly values typography, loading performance, and SEO. Strongly dislikes generic, "AI-generated", or cheap cookie-cutter template vibes.

## 3. Core Values (Desired Impressions)

- **Trustworthy**: Inspires confidence and professional reliability.
- **Clear & Structured**: The instructor explains well, and the curriculum is visibly organized.
- **Soft Premium**: Approchable but not lightweight; emotional touch but grounded in academics.

## 4. Tone & Manner (Design Rules)

- **Keywords**: soft premium, calm academic, clear mentor, sky, cloud, structured.
- **Anti-Keywords (STRICTLY FORBIDDEN)**: Idol photoshoot style, overly romantic/feminine mood, low contrast (hurting readability), excessive decoration, style over substance.
- **Typography**:
  - `A2Z` Font: Hero, Brand Name, Short section titles.
  - `Pretendard` Font: Body text, Buttons, Forms, FAQs. (Maintain strong, bold contrast for text/CTAs).
- **Color Strategy**: Use pastel tones strictly for background depth separation, not for primary elements.

## 5. Technical & UI Strategy (Engine Constraints)

- **Custom UI Only**: Do NOT use external pre-built UI libraries (e.g., MUI, AntD) or Headless UI. Rely strictly on custom-built components (using Tailwind CSS) to avoid a generic, mass-produced look.
- **Strict Image Optimization**:
  - Store actual content images and the instructor's photo in `src/assets` (separate from monorepo shared assets).
  - Public folder (`public/`) is strictly for exceptional static files.
  - Always prioritize `SVG` for logos, icons, and decorative elements.
  - Apply `priority` (LCP optimization) ONLY to the single main Hero image (e.g., `humanImage.jpeg`).
  - ALL images must have explicit `alt` tags and `width`/`height` attributes to prevent CLS (Cumulative Layout Shift). Use original images that match the rendered size; do not leave unnecessarily large original files.
- **Future-Proofing**: Design the architecture and routing so that 1 or 2 `/posts` pages (announcements/columns) can be seamlessly attached in the near future.

## 6. Out of Scope (Do Not Implement)

- CMS integration
- Login / Authentication
- Admin dashboard
- Comments / Complex board features
- External UI frameworks
- Heavy or excessive scroll animations
