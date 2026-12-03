// 페이지에 보여줄 프로필과 링크 목록. 이 파일만 고치면 내용이 바뀐다.

export type Profile = {
  name: string;
  /** 한글 이름 아래에 조금 작게 표시하는 영어 이름 */
  englishName?: string;
  bio: string;
  /** public/ 기준 경로 또는 외부 이미지 URL */
  avatar: string;
};

export type LinkItem = {
  /** 클릭 수 집계 키. 한 번 정한 뒤에는 바꾸지 않는다 (바꾸면 집계가 0부터 다시 시작). */
  id: string;
  title: string;
  url: string;
  description?: string;
};

// ── 보여주기용 더미 값 ─────────────────────────────────────────
// 실제 내용은 나중에 채운다. 사진은 public/profile.svg(더미)를 교체하거나 avatar 경로를 바꾼다.
// 링크 url은 example.com 더미 주소다.

export const profile: Profile = {
  name: "조경남 (趙京男)",
  englishName: "Elon Cho",
  bio: "풀스택개발자/SQL성능튜닝/DA/Road Cyclist\n\n요즘은 AI 개발에 푹 빠져 있고\nAI를 이용한 SQL 튜닝에도 관심이 많아요",
  avatar: "/ckn71.jpg",
};

export const links: LinkItem[] = [
  {
    id: "github",
    title: "GitHub",
    url: "https://github.com/ckn1971/linknamu",
    description: "코드 저장소",
  },
  {
    id: "blog",
    title: "블로그",
    url: "https://blog.naver.com/ckn71",
    description: "개발 기록",
  },
  {
    id: "instagram",
    title: "Instagram",
    url: "https://example.com/instagram",
    description: "일상 기록",
  },
];

export const linkIds = new Set(links.map((link) => link.id));
