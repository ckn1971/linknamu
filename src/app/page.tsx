import LinkCard from "@/components/LinkCard";
import ProfileHeader from "@/components/ProfileHeader";
import ThemeToggle from "@/components/ThemeToggle";
import { links, profile } from "@/data/profile";
import { getClickCounts } from "@/lib/clicks";

// 클릭 수는 요청마다 새로 읽는다.
export const dynamic = "force-dynamic";

// wireframe.png 구성: 위에서부터 원형 프로필 사진 → 이름 → 소개 → 링크 카드(세로).
export default async function Home() {
  const counts = await getClickCounts(links.map((link) => link.id));

  return (
    <main className="relative mx-auto min-h-dvh w-full max-w-[28rem] px-7 pb-20 pt-20 sm:px-8 sm:pt-24">
      {/* 와이어프레임 흐름을 밀어내지 않도록 토글은 오른쪽 위에 띄운다. */}
      <div className="absolute right-5 top-5">
        <ThemeToggle />
      </div>

      <ProfileHeader profile={profile} />

      <nav aria-label="링크 목록" className="mt-12">
        <ul className="flex flex-col gap-5">
          {links.map((link) => (
            <li key={link.id}>
              <LinkCard link={link} initialCount={counts[link.id] ?? 0} />
            </li>
          ))}
        </ul>
      </nav>
    </main>
  );
}
