import Image from "next/image";
import Link from "next/link";
import SectionLabel from "@/components/SectionLabel";
import BoardRow from "@/components/BoardRow";
import PlanCard from "@/components/PlanCard";
import { PLANS } from "@/data/plans";

const BOARD = [
  { code: "T-01", place: "黒川温泉", season: "秋・冬", duration: "2泊3日" },
  { code: "T-02", place: "山陰本線", season: "春", duration: "3泊4日" },
  { code: "T-03", place: "谷中", season: "一年中", duration: "日帰り〜1泊" },
  { code: "T-04", place: "白川郷", season: "冬限定", duration: "1泊2日" },
];

const FEATURES = [
  {
    title: "土地の時間に合わせる",
    body:
      "観光地を駆け足で巡るのではなく、宿の主人や漁師、職人の一日の流れに合わせて旅程を組みます。待つことも、旅の一部です。",
  },
  {
    title: "一日3組までのご案内",
    body:
      "各日程の同行者数を絞ることで、現地の方とゆっくり話せる距離感を保っています。静けさそのものが、旅の価値だと考えています。",
  },
  {
    title: "鉄道とローカル線にこだわる",
    body:
      "飛行機や高速道路ではなく、各駅停車やローカル線を軸に旅程を設計。車窓の移り変わりこそが、旅の本編だと思っています。",
  },
  {
    title: "現地ガイドとの直接契約",
    body:
      "代理店を介さず、各地のガイドや宿と直接やり取りをしています。中間コストを抑え、現地に還る旅をかたちにしています。",
  },
];

export default function HomePage() {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden border-b border-kraft">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1528360983277-13d401cdc186?q=80&w=1600&auto=format&fit=crop"
            alt="霧に包まれた日本の山あいの風景"
            fill
            priority
            className="object-cover"
          />
          <div className="absolute inset-0 bg-ink/55" />
        </div>

        <div className="relative mx-auto flex max-w-content flex-col gap-10 px-5 py-24 sm:px-8 sm:py-32">
          <p className="font-body text-xs tracking-wides text-washi/70">
            TABI NO OTO — 国内旅行プランニング
          </p>
          <h1 className="max-w-3xl font-display text-4xl leading-[1.4] text-washi sm:text-5xl sm:leading-[1.4] md:text-6xl">
            観光地ではなく、
            <br />
            土地の時間を旅する。
          </h1>
          <p className="max-w-xl font-body text-base leading-8 text-washi/80 sm:text-lg">
            旅の音は、温泉、ローカル線、古い町並みをめぐる少人数の旅をご提案します。次の出発案内をご覧ください。
          </p>

          <div className="flex flex-wrap gap-4">
            <Link
              href="/plans"
              className="rounded-full bg-akane px-7 py-3 font-body text-sm tracking-wide text-washi transition-colors hover:bg-akane-dark"
            >
              旅のプランを見る
            </Link>
            <Link
              href="/contact"
              className="rounded-full border border-washi/60 px-7 py-3 font-body text-sm tracking-wide text-washi transition-colors hover:bg-washi hover:text-ink"
            >
              旅の相談をする
            </Link>
          </div>
        </div>
      </section>

      {/* DEPARTURE BOARD */}
      <section className="border-b border-kraft bg-washi">
        <div className="mx-auto max-w-content px-5 py-16 sm:px-8 sm:py-20">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <SectionLabel>次の出発案内</SectionLabel>
              <h2 className="mt-4 font-display text-3xl text-ink sm:text-4xl">
                今、ご案内している旅程
              </h2>
            </div>
            <p className="font-body text-sm leading-7 text-ink/60 sm:max-w-xs">
              出発案内は駅の発着板にならい、行き先・季節・日数だけをお伝えします。詳細は各プランページで。
            </p>
          </div>

          <div className="mt-10">
            {BOARD.map((row) => (
              <BoardRow key={row.code} {...row} />
            ))}
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section id="features" className="border-b border-kraft bg-tan">
        <div className="mx-auto max-w-content px-5 py-20 sm:px-8 sm:py-24">
          <SectionLabel>旅の音について</SectionLabel>
          <h2 className="mt-4 max-w-xl font-display text-3xl text-ink sm:text-4xl">
            私たちが旅程を組むときに、
            <br />
            大切にしていること
          </h2>

          <div className="mt-14 grid gap-x-10 gap-y-14 sm:grid-cols-2">
            {FEATURES.map((f, i) => (
              <div key={f.title} className="flex gap-5">
                <span className="font-display text-3xl text-akane/70">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="font-display text-xl text-ink">{f.title}</h3>
                  <p className="mt-3 font-body text-sm leading-7 text-ink/70">{f.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PLANS PREVIEW */}
      <section className="border-b border-kraft bg-washi">
        <div className="mx-auto max-w-content px-5 py-20 sm:px-8 sm:py-24">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <SectionLabel>旅のプラン</SectionLabel>
              <h2 className="mt-4 font-display text-3xl text-ink sm:text-4xl">
                季節ごとにご案内する旅程
              </h2>
            </div>
            <Link
              href="/plans"
              className="font-body text-sm tracking-wide text-akane hover:underline"
            >
              すべてのプランを見る →
            </Link>
          </div>

          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {PLANS.slice(0, 3).map((plan) => (
              <PlanCard key={plan.slug} plan={plan} />
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT TEASER */}
      <section className="bg-ink text-washi">
        <div className="mx-auto grid max-w-content gap-12 px-5 py-20 sm:px-8 sm:py-24 md:grid-cols-2 md:items-center">
          <div>
            <SectionLabel>私たちについて</SectionLabel>
            <h2 className="mt-4 font-display text-3xl leading-relaxed sm:text-4xl">
              小さな旅行会社が、
              <br />
              なぜローカル線にこだわるのか
            </h2>
            <p className="mt-6 max-w-md font-body text-sm leading-7 text-washi/75">
              旅の音は京都の小さな事務所からはじまりました。観光バスでは出会えない景色を届けたい、という思いだけで旅程を組んでいます。
            </p>
            <Link
              href="/about"
              className="mt-8 inline-block rounded-full border border-washi/50 px-7 py-3 font-body text-sm tracking-wide text-washi transition-colors hover:bg-washi hover:text-ink"
            >
              私たちの物語を読む
            </Link>
          </div>
          <div className="relative h-72 overflow-hidden rounded-sm sm:h-96">
            <Image
              src="https://images.unsplash.com/photo-1494500764479-0c8f2919a3d8?q=80&w=1200&auto=format&fit=crop"
              alt="ローカル線のホームで電車を待つ旅人"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </section>
    </>
  );
}
