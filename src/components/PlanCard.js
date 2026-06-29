import Image from "next/image";
import Link from "next/link";

export default function PlanCard({ plan }) {
  return (
    <Link
      href={`/plans#${plan.slug}`}
      className="group flex flex-col overflow-hidden rounded-sm border border-kraft bg-washi transition-shadow hover:shadow-[0_18px_40px_-22px_rgba(28,43,45,0.35)]"
    >
      <div className="relative h-56 w-full overflow-hidden">
        <Image
          src={plan.image}
          alt={plan.imageAlt}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <span className="absolute left-4 top-4 rounded-full bg-ink/80 px-3 py-1 font-body text-xs tracking-wide text-washi">
          {plan.season}
        </span>
      </div>
      <div className="flex flex-1 flex-col gap-3 p-6">
        <div className="flex items-baseline justify-between gap-2 font-body text-xs tracking-wide text-moss">
          <span>{plan.region}</span>
          <span>{plan.duration}</span>
        </div>
        <h3 className="font-display text-xl text-ink">{plan.title}</h3>
        <p className="font-body text-sm leading-7 text-ink/70">{plan.description}</p>
        <div className="mt-auto flex items-center justify-between border-t border-kraft pt-4">
          <span className="font-display text-lg text-akane">
            ¥{plan.price.toLocaleString("ja-JP")}
            <span className="ml-1 font-body text-xs text-ink/50">〜 / 1名</span>
          </span>
          <span className="font-body text-xs tracking-wide text-ink/60 group-hover:text-akane">
            詳しく見る →
          </span>
        </div>
      </div>
    </Link>
  );
}
