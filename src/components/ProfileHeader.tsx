import Image from "next/image";
import type { Profile } from "@/data/profile";

export default function ProfileHeader({ profile }: { profile: Profile }) {
  return (
    <header className="flex flex-col items-center text-center">
      {/* 원형 사진에 살짝 입체감: 뒤쪽의 은은한 살구빛 번짐 + 밝은 테두리 + 아래로 떨어지는 그림자 + 안쪽 음영.
          isolate로 쌓임 맥락을 따로 만들어 번짐(-z-10)이 페이지 배경 뒤로 숨지 않게 한다. */}
      <div className="relative isolate">
        <div
          aria-hidden
          className="absolute inset-3 -z-10 translate-y-5 rounded-full bg-orange-300/60 blur-2xl dark:bg-orange-500/20"
        />
        <div className="relative rounded-full bg-gradient-to-b from-white to-orange-100 p-1.5 shadow-[0_22px_45px_-18px_rgba(124,64,28,0.5),0_6px_14px_-6px_rgba(124,64,28,0.25)] dark:from-white/30 dark:to-white/5 dark:shadow-[0_22px_45px_-18px_rgba(0,0,0,0.8)]">
          <Image
            src={profile.avatar}
            alt={`${profile.name} 프로필 사진`}
            width={224}
            height={224}
            priority
            // Next 이미지 최적화는 SVG를 처리하지 않으므로 SVG는 원본 그대로 쓴다.
            unoptimized={profile.avatar.endsWith(".svg")}
            // 세로로 긴 사진이라 위쪽 하늘을 덜어내고 사람과 자전거가 원에 들어오도록 자르는 위치를 아래쪽(80%)으로 둔다.
            className="size-40 rounded-full object-cover object-[center_80%] sm:size-44"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute inset-1.5 rounded-full shadow-[inset_0_2px_6px_rgba(255,255,255,0.45),inset_0_-10px_18px_rgba(60,30,10,0.18)]"
          />
        </div>
      </div>

      <h1 className="mt-8 text-[1.625rem] font-bold leading-tight tracking-[-0.02em] text-stone-900 dark:text-stone-50">
        {profile.name}
      </h1>
      {profile.englishName && (
        <p
          lang="en"
          className="mt-2 text-xs font-semibold uppercase tracking-[0.28em] text-orange-900/50 dark:text-orange-200/60"
        >
          {profile.englishName}
        </p>
      )}
      <p className="mt-5 whitespace-pre-line break-keep text-[0.9375rem] leading-relaxed text-stone-600 dark:text-stone-300">
        {profile.bio}
      </p>
    </header>
  );
}
