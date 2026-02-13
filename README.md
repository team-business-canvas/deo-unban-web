# Unban

Turborepo 기반 모노리포 프로젝트

## 프로젝트 구조

```
unban/
├── apps/
│   ├── web/          # 프론트엔드 (Next.js)
│   └── api/          # 백엔드 (Hono)
├── packages/         # 공유 패키지
├── turbo.json
├── package.json
└── README.md
```

## 기술 스택

### Web (`apps/web`)

| 기술 | 최소 버전 | 설명 |
|------|-----------|------|
| Webpack | - | 번들러 |
| Next.js | 14.2.6+ | React 프레임워크 |
| React.js | 18.2.0+ | UI 라이브러리 |
| Material-UI (MUI) | - | 컴포넌트 라이브러리 |
| Tailwind CSS | - | 유틸리티 CSS 프레임워크 |

### API (`apps/api`)

| 기술 | 설명 |
|------|------|
| Hono | 경량 웹 프레임워크 |

## 시작하기

### 설치

```bash
npm install
```

### 개발 서버 실행

```bash
# 전체 실행
npx turbo dev

# 개별 실행
npx turbo dev --filter=web
npx turbo dev --filter=api
```

### 빌드

```bash
npx turbo build
```
