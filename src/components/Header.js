"use client";

import Link from "next/link";
import { useState } from "react";

const NAV_LINKS = [
  { href: "/", label: "ホーム" },
  { href: "/plans", label: "旅のプラン" },
  { href: "/about", label: "私たちについて" },
  { href: "/contact", label: "お問い合わせ" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-kraft bg-washi/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-content items-center justify-between px-5 py-4 sm:px-8">
        <Link href="/" className="flex items-center gap-3" onClick={() => setOpen(false)}>
          <span className="hanko" aria-hidden="true">旅</span>
          <span className="font-display text-lg tracking-widish text-ink sm:text-xl">
            旅の音
            <span className="ml-2 hidden text-xs font-body font-light tracking-wides text-moss sm:inline">
              TABI NO OTO
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="font-body text-sm tracking-wide text-ink/80 transition-colors hover:text-akane"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/contact"
            className="rounded-full border border-akane px-5 py-2 font-body text-sm tracking-wide text-akane transition-colors hover:bg-akane hover:text-washi"
          >
            ご相談する
          </Link>
        </nav>

        <button
          type="button"
          aria-label={open ? "メニューを閉じる" : "メニューを開く"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 md:hidden"
        >
          <span
            className={`h-px w-6 bg-ink transition-transform ${
              open ? "translate-y-[3.5px] rotate-45" : ""
            }`}
          />
          <span
            className={`h-px w-6 bg-ink transition-transform ${
              open ? "-translate-y-[3.5px] -rotate-45" : ""
            }`}
          />
        </button>
      </div>

      {open && (
        <nav className="border-t border-kraft bg-washi px-5 py-4 md:hidden">
          <ul className="flex flex-col gap-4">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block font-body text-base text-ink/85"
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/contact"
                onClick={() => setOpen(false)}
                className="mt-1 inline-block rounded-full border border-akane px-5 py-2 font-body text-sm text-akane"
              >
                ご相談する
              </Link>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
