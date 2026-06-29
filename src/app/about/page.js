import Image from "next/image";
import SectionLabel from "@/components/SectionLabel";

const VALUES = [
  {
    title: "速さより、深さを",
    body: "一日に多くの場所を回ることを目的にしません。一つの町、一つの宿に長く滞在し、土地の呼吸を感じることを大切にしています。",
  },
  {
    title: "現地との対等な関係",
    body: "宿や商店を「観光資源」としてではなく、長く付き合う相手として捉えています。無理な値引き交渉はせず、適正な対価をお支払いしています。",
  },
  {
    title: "記録ではなく、記憶を",
    body: "写真に収めるための旅ではなく、後から思い出す旅をつくりたい。だからこそ、予定を詰め込みすぎない余白を意図的に残しています。",
  },
];

const TIMELINE = [
  { year: "2018", text: "京都市中京区の小さな町家事務所で、旅の音を創業。" },
  { year: "2019", text: "山陰本線をめぐる各駅停車の旅を、初めての公式プランとして発表。" },
  { year: "2021", text: "現地ガイド・宿との直接契約を全プランに拡大。" },
  { year: "2024", text: "一日3組までのご案内体制を確立し、現在の旅程設計に至る。" },
];

export default function AboutPage() {
  return (
    <>
      <section className="border-b border-kraft bg-tan">
        <div className="mx-auto max-w-content px-5 py-20 sm:px-8 sm:py-28">
          <SectionLabel>私たちについて</SectionLabel>
          <h1 className="mt-4 max-w-2xl font-display text-4xl leading-relaxed text-ink sm:text-5xl">
            観光ではなく、
            <br />
            土地との関わりを旅にする
          </h1>
          <p className="mt-6 max-w-xl font-body text-base leading-8 text-ink/70">
            旅の音は、京都の小さな事務所からはじまった旅行会社です。代理店としてではなく、土地と旅人の間に立つ案内人として、旅程をひとつひとつ組んでいます。
          </p>
        </div>
      </section>

      <section className="border-b border-kraft bg-washi">
        <div className="mx-auto grid max-w-content gap-12 px-5 py-20 sm:px-8 sm:py-24 md:grid-cols-2 md:items-center">
          <div className="relative h-72 overflow-hidden rounded-sm sm:h-96 md:order-2">
            <Image
              src="https://images.unsplash.com/photo-1545569341-9eb8b30979d9?q=80&w=1200&auto=format&fit=crop"
              alt="町家の事務所で旅程を組むスタッフ"
              fill
              className="object-cover"
            />
          </div>
          <div className="md:order-1">
            <SectionLabel>はじまり</SectionLabel>
            <h2 className="mt-4 font-display text-3xl text-ink sm:text-4xl">
              一枚の時刻表から
              <br />
              はじまった旅行会社
            </h2>
            <p className="mt-6 font-body text-sm leading-7 text-ink/70">
              創業者は、もともと地方紙の記者でした。取材で訪れた山間の温泉郷で出会った一軒の宿と、その土地に流れる時間に強く惹かれ、同じ体験を旅人に届けたいと旅の音を立ち上げました。
            </p>
            <p className="mt-4 font-body text-sm leading-7 text-ink/70">
              今も全てのプランは、スタッフが実際に足を運び、宿の主人やガイドと顔を合わせてから組み立てられています。
            </p>
          </div>
        </div>
      </section>

      <section className="border-b border-kraft bg-tan">
        <div className="mx-auto max-w-content px-5 py-20 sm:px-8 sm:py-24">
          <SectionLabel>大切にしていること</SectionLabel>
          <h2 className="mt-4 max-w-lg font-display text-3xl text-ink sm:text-4xl">
            旅程を組むときの、
            <br />
            三つの基準
          </h2>

          <div className="mt-14 grid gap-10 sm:grid-cols-3">
            {VALUES.map((v) => (
              <div key={v.title} className="border-t border-akane pt-6">
                <h3 className="font-display text-lg text-ink">{v.title}</h3>
                <p className="mt-3 font-body text-sm leading-7 text-ink/70">{v.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-washi">
        <div className="mx-auto max-w-content px-5 py-20 sm:px-8 sm:py-24">
          <SectionLabel>沿革</SectionLabel>
          <h2 className="mt-4 font-display text-3xl text-ink sm:text-4xl">これまでの歩み</h2>

          <div className="mt-12 flex flex-col">
            {TIMELINE.map((item) => (
              <div
                key={item.year}
                className="flex gap-6 border-b border-kraft py-6 first:border-t"
              >
                <span className="w-16 shrink-0 font-display text-lg text-akane">{item.year}</span>
                <p className="font-body text-sm leading-7 text-ink/75">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
