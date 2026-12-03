"use client";

import { useState } from "react";
import type { LinkItem } from "@/data/profile";

type Props = {
  link: LinkItem;
  initialCount: number;
};

function recordClick(id: string) {
  const body = JSON.stringify({ id });
  // sendBeacon은 새 탭으로 넘어가거나 페이지를 떠나도 요청이 끊기지 않는다.
  if (navigator.sendBeacon) {
    navigator.sendBeacon(
      "/api/clicks",
      new Blob([body], { type: "application/json" }),
    );
    return;
  }
  void fetch("/api/clicks", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body,
    keepalive: true,
  });
}

export default function LinkCard({ link, initialCount }: Props) {
  const [count, setCount] = useState(initialCount);

  return (
    <a
      href={link.url}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => {
        recordClick(link.id);
        setCount((c) => c + 1);
      }}
      // 글래스모피즘: 반투명 흰 면 + 배경 흐림 + 밝은 테두리 + 따뜻한 톤의 부드러운 그림자
      className="group relative flex min-h-[4.75rem] items-center gap-4 overflow-hidden rounded-[1.75rem] border border-white/70 bg-white/45 px-6 py-5 shadow-[0_12px_32px_-14px_rgba(124,64,28,0.3)] backdrop-blur-xl backdrop-saturate-150 transition duration-300 ease-out hover:-translate-y-0.5 hover:bg-white/65 hover:shadow-[0_18px_40px_-16px_rgba(124,64,28,0.4)] active:translate-y-0 active:scale-[0.99] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange-400 dark:border-white/10 dark:bg-white/[0.06] dark:shadow-[0_12px_32px_-14px_rgba(0,0,0,0.7)] dark:hover:bg-white/[0.1]"
    >
      {/* 유리 윗면에 맺히는 가는 빛 */}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-white to-transparent dark:via-white/30"
      />
      <div className="min-w-0 flex-1">
        <p className="truncate text-base font-semibold tracking-[-0.01em] text-stone-900 dark:text-stone-50">
          {link.title}
        </p>
        {link.description && (
          <p className="mt-0.5 truncate text-[0.8125rem] text-stone-500 dark:text-stone-400">
            {link.description}
          </p>
        )}
      </div>
      <span
        className="shrink-0 text-xs tabular-nums text-stone-400 dark:text-stone-500"
        aria-label={`클릭 ${count}회`}
      >
        {count.toLocaleString("ko-KR")}회
      </span>
      <span
        aria-hidden
        className="grid size-9 shrink-0 place-items-center rounded-full bg-white/70 text-stone-500 shadow-[0_2px_6px_-2px_rgba(124,64,28,0.25)] transition duration-300 group-hover:bg-white group-hover:text-stone-900 dark:bg-white/10 dark:text-stone-300 dark:group-hover:bg-white/20 dark:group-hover:text-white"
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
          className="size-4 transition-transform duration-300 group-hover:-translate-y-px group-hover:translate-x-px"
        >
          <path d="M7 17 17 7M8 7h9v9" />
        </svg>
      </span>
    </a>
  );
}
