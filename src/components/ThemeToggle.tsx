"use client";

import { useEffect, useState } from "react";

type Theme = "light" | "dark";

export default function ThemeToggle() {
  // 첫 렌더에서는 테마를 모른다. 화면 색은 layout의 인라인 스크립트가 이미 맞춰 두었다.
  const [theme, setTheme] = useState<Theme | null>(null);

  useEffect(() => {
    setTheme(
      document.documentElement.classList.contains("dark") ? "dark" : "light",
    );
  }, []);

  function toggle() {
    const next: Theme = theme === "dark" ? "light" : "dark";
    document.documentElement.classList.toggle("dark", next === "dark");
    try {
      localStorage.setItem("theme", next);
    } catch {
      // 저장소를 못 쓰는 환경(사생활 보호 모드 등)에서는 이번 방문에만 적용한다.
    }
    setTheme(next);
  }

  const label =
    theme === "dark" ? "밝은 화면으로 전환" : "어두운 화면으로 전환";

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={label}
      title={label}
      className="rounded-full border border-white/70 bg-white/45 p-2.5 text-stone-600 shadow-[0_6px_18px_-8px_rgba(124,64,28,0.35)] backdrop-blur-xl transition duration-300 hover:bg-white/70 hover:text-stone-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-400 dark:border-white/10 dark:bg-white/[0.06] dark:text-stone-300 dark:shadow-none dark:hover:bg-white/[0.12] dark:hover:text-white"
    >
      {/* 테마를 알기 전에도 버튼 크기가 변하지 않게 아이콘 자리를 고정한다. */}
      <span className="block h-5 w-5" aria-hidden>
        {theme === "dark" ? <SunIcon /> : theme === "light" ? <MoonIcon /> : null}
      </span>
    </button>
  );
}

function SunIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
    </svg>
  );
}
