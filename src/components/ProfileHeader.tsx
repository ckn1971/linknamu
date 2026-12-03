import Image from "next/image";
import type { Profile } from "@/data/profile";

export default function ProfileHeader({ profile }: { profile: Profile }) {
  return (
    <header className="flex flex-col items-center text-center">
      {/* 와이어프레임처럼 화면 폭의 절반 남짓을 차지하는 큰 원형 사진.
          세로로 긴 사진이라 위쪽 하늘을 덜어내고 사람과 자전거가 원에 들어오도록 자르는 위치를 아래쪽(80%)으로 둔다. */}
      <Image
        src={profile.avatar}
        alt={`${profile.name} 프로필 사진`}
        width={224}
        height={224}
        priority
        // Next 이미지 최적화는 SVG를 처리하지 않으므로 SVG는 원본 그대로 쓴다.
        unoptimized={profile.avatar.endsWith(".svg")}
        className="aspect-square w-3/5 max-w-56 rounded-full object-cover object-[center_80%] shadow-lg ring-4 ring-white dark:ring-neutral-800"
      />
      <h1 className="mt-6 text-2xl font-bold tracking-tight">{profile.name}</h1>
      {profile.englishName && (
        <p lang="en" className="mt-0.5 text-lg font-semibold text-neutral-700 dark:text-neutral-300">
          {profile.englishName}
        </p>
      )}
      <p className="mt-2 whitespace-pre-line text-base text-neutral-600 dark:text-neutral-400">
        {profile.bio}
      </p>
    </header>
  );
}
