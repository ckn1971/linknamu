# 링크나무

내 모든 링크를 한 페이지에 모아두고, 하나의 URL로 공유하는 서비스입니다. (`PRD.md` 참고)

- 프로필: 이름, 한 줄 소개, 원형 프로필 사진
- 링크 카드 목록 (새 탭으로 열림)
- 다크모드 토글 (선택은 브라우저에 저장, 처음엔 기기 설정을 따름)
- 링크별 클릭 수 집계 (MongoDB Atlas)

## 시작하기

```bash
npm install
cp .env.local.example .env.local   # MongoDB 연결 문자열 입력
npm run dev
```

브라우저에서 http://localhost:3000 을 엽니다.

`MONGODB_URI`를 비워 두면 클릭 수 집계 없이 페이지만 동작합니다 (클릭 수는 0으로 표시).

## 내 정보로 바꾸기

- 이름·소개·링크: `src/data/profile.ts`
- 프로필 사진: `public/` 에 이미지를 넣고 `profile.avatar` 경로를 바꿉니다.
  외부 이미지 URL을 쓰려면 `next.config.mjs`의 `images.remotePatterns`에 도메인을 추가해야 합니다.
- 링크의 `id`는 클릭 수 집계 키입니다. 한 번 정한 뒤 바꾸면 그 링크의 집계가 0부터 다시 시작됩니다.

## 구조

```
src/
  app/
    page.tsx              메인 페이지 (서버에서 클릭 수를 읽어 렌더)
    layout.tsx            다크모드 초기화 스크립트, 메타데이터
    api/clicks/route.ts   POST { id } → 클릭 수 +1
  components/
    ProfileHeader.tsx     프로필 사진·이름·소개
    LinkCard.tsx          링크 카드 (클릭 시 집계 요청 전송)
    ThemeToggle.tsx       다크모드 토글 버튼
  data/profile.ts         프로필·링크 데이터
  lib/
    mongodb.ts            MongoDB 연결 (캐시)
    clicks.ts             클릭 수 조회·증가
```

클릭 수는 `clicks` 컬렉션에 `{ _id: <링크 id>, count: <숫자> }` 형태로 저장됩니다.

## 배포 (Vercel)

1. 저장소를 Vercel에 연결합니다.
2. Project Settings → Environment Variables에 `MONGODB_URI`, `MONGODB_DB`를 추가합니다.
3. MongoDB Atlas의 Network Access에서 Vercel이 접속할 수 있도록 허용합니다 (예: `0.0.0.0/0`).
