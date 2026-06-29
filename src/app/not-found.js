import Link from "next/link";

export default function NotFound() {
  return (
    <section className="flex min-h-[60vh] flex-col items-center justify-center gap-6 bg-washi px-5 text-center">
      <span className="hanko" aria-hidden="true">
        無
      </span>
      <h1 className="font-display text-3xl text-ink sm:text-4xl">
        このページは見つかりませんでした
      </h1>
      <p className="max-w-md font-body text-sm leading-7 text-ink/65">
        お探しのページは移動または削除された可能性があります。トップページから、もう一度お探しください。
      </p>
      <Link
        href="/"
        className="rounded-full bg-akane px-7 py-3 font-body text-sm tracking-wide text-washi transition-colors hover:bg-akane-dark"
      >
        ホームへ戻る
      </Link>
    </section>
  );
}
