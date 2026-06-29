"use client";

import { useMemo, useState } from "react";
import SectionLabel from "@/components/SectionLabel";
import PlanCard from "@/components/PlanCard";
import { PLANS } from "@/data/plans";

const SEASON_FILTERS = ["すべて", "春", "夏", "秋", "冬", "一年中"];

export default function PlansPage() {
  const [activeSeason, setActiveSeason] = useState("すべて");

  const filtered = useMemo(() => {
    if (activeSeason === "すべて") return PLANS;
    return PLANS.filter((p) => p.season.includes(activeSeason));
  }, [activeSeason]);

  return (
    <>
      <section className="border-b border-kraft bg-tan">
        <div className="mx-auto max-w-content px-5 py-20 sm:px-8 sm:py-28">
          <SectionLabel>旅のプラン</SectionLabel>
          <h1 className="mt-4 max-w-2xl font-display text-4xl leading-relaxed text-ink sm:text-5xl">
            季節と土地で選ぶ、
            <br />
            少人数の旅程
          </h1>
          <p className="mt-6 max-w-xl font-body text-base leading-8 text-ink/70">
            すべてのプランは一日3組までのご案内です。気になる旅程がございましたら、お気軽にお問い合わせください。
          </p>
        </div>
      </section>

      <section className="bg-washi">
        <div className="mx-auto max-w-content px-5 py-16 sm:px-8 sm:py-20">
          <div className="flex flex-wrap gap-3" role="group" aria-label="季節で絞り込む">
            {SEASON_FILTERS.map((season) => (
              <button
                key={season}
                type="button"
                onClick={() => setActiveSeason(season)}
                aria-pressed={activeSeason === season}
                className={`rounded-full border px-5 py-2 font-body text-sm tracking-wide transition-colors ${
                  activeSeason === season
                    ? "border-akane bg-akane text-washi"
                    : "border-kraft text-ink/70 hover:border-akane hover:text-akane"
                }`}
              >
                {season}
              </button>
            ))}
          </div>

          {filtered.length > 0 ? (
            <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map((plan) => (
                <div key={plan.slug} id={plan.slug}>
                  <PlanCard plan={plan} />
                </div>
              ))}
            </div>
          ) : (
            <p className="mt-16 font-body text-sm text-ink/60">
              この季節に該当するプランは、現在ご用意がありません。「すべて」からご覧ください。
            </p>
          )}
        </div>
      </section>
    </>
  );
}
