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
      className="group flex min-h-20 items-center justify-between gap-4 rounded-2xl border border-neutral-200 bg-white px-5 py-4 shadow-sm transition hover:-translate-y-0.5 hover:border-emerald-500 hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-500 dark:border-neutral-800 dark:bg-neutral-900 dark:hover:border-emerald-400"
    >
      <div className="min-w-0">
        <p className="truncate font-semibold">{link.title}</p>
        {link.description && (
          <p className="mt-0.5 truncate text-sm text-neutral-500 dark:text-neutral-400">
            {link.description}
          </p>
        )}
      </div>
      <span
        className="shrink-0 text-xs tabular-nums text-neutral-400 dark:text-neutral-500"
        aria-label={`클릭 ${count}회`}
      >
        {count.toLocaleString("ko-KR")}회
      </span>
    </a>
  );
}
