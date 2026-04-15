# 서하늘 영어 강사 랜딩페이지 설계서

**Date:** 2026-04-15
**Status:** Approved

## Summary

서하늘 영어 강사 프로모셔널 랜딩페이지. 온라인 명함 겸 전환 유도 페이지. React 19 + TypeScript + Vite 8 + 순수 CSS.

## Design Decisions

### Hero Style

Dark Premium — Charcoal 배경 + 그래디언트 메시 + 강사 사진 우측 + 카피 좌측 + CTA 버튼.

### Color Palette

Charcoal `#1c1917` + Warm Amber `#d97706`. CSS 커스텀 프로퍼티로 관리.

### Typography

Pretendard 전면.

## Section Structure (7 sections)

### 1. Nav

플로팅 글래스모피즘 바. 로고 + 메뉴 (소개/커리큘럼/후기) + CTA 버튼 (상담신청). 스크롤 시 배경 blur.

### 2. Hero

Charcoal 그래디언트 배경. 좌측: 서브헤드라인 + 메인카피 + 설명 + CTA 버튼 2개. 우측: 강사 사진. 장식용 그래디언트 오브.

### 3. 소개 (About)

밝은 배경 전환. 지그재그 레이아웃 — 좌측 강사 사진, 우측 경력/철학 텍스트.

### 4. 커리큘럼 (Features)

Bento grid. 3-4개 카드 (1:1 맞춤, 수준별 커리큘럼, 피드백 시스템 등). 각 카드 아이콘 + 제목 + 설명.

### 5. 후기 (Testimonials)

학생/학부모 후기 카드. Masonry 느낌. 실제 한국 이름 + 구체적 후기.

### 6. CTA

풀블리드 다크 섹션. 큰 카피 + 단일 CTA 버튼. 신뢰 요소 하단.

### 7. Footer

미니멀. 로고 + 연락처 + 카피라이트.

## Technical Constraints

| 항목           | 방식                                                     |
| -------------- | -------------------------------------------------------- |
| 스타일링       | 순수 CSS + CSS 커스텀 프로퍼티 (외부 UI 라이브러리 금지) |
| 컴포넌트       | 단일 App.tsx에 섹션별 함수형 컴포넌트                    |
| 이미지         | src/assets/에 Vite import. Hero 사진에 priority          |
| 다크모드       | prefers-color-scheme 미디어쿼리                          |
| 반응형         | 1024px 브레이크포인트                                    |
| React Compiler | 수동 메모이제이션 금지 (useMemo, React.memo)             |
| 애니메이션     | CSS @keyframes + IntersectionObserver                    |
| 데이터 분리    | 강사 정보 상수 객체로 분리 (재사용 템플릿화)             |
| 언어           | 모든 텍스트 자연스러운 한국어                            |

## Assets

- 강사 사진: `shared/assets/images/서하늘강사/humanImage.jpeg` → src/assets 복사
- 배너 이미지 5종: `shared/assets/images/서하늘강사/banner*.png`
- 폰트: Pretendard (shared/assets/fonts/Pretendard/)

## Out of Scope

CMS, 로그인, 어드민, 댓글, 외부 UI 프레임워크 금지
과도한 스크롤 애니메이션은 도메인에 맞게 구현하기 위해 최소화
