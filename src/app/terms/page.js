import SectionLabel from "@/components/SectionLabel";

export const metadata = {
  title: "利用規約 | 旅の音",
};

export default function TermsPage() {
  return (
    <section className="bg-washi">
      <div className="mx-auto max-w-content px-5 py-20 sm:px-8 sm:py-28">
        <SectionLabel>利用規約</SectionLabel>
        <h1 className="mt-4 font-display text-4xl text-ink sm:text-5xl">ご利用にあたって</h1>

        <div className="mt-12 flex max-w-2xl flex-col gap-8 font-body text-sm leading-7 text-ink/75">
          <div>
            <h2 className="font-display text-lg text-ink">第1条（適用範囲）</h2>
            <p className="mt-3">
              本規約は、旅の音（以下「当社」）が提供する旅行プランおよび本ウェブサイトの
              利用に関する条件を定めるものです。
            </p>
          </div>
          <div>
            <h2 className="font-display text-lg text-ink">第2条（ご予約とお支払い）</h2>
            <p className="mt-3">
              ご予約は、当社からの確認連絡をもって成立いたします。お支払い方法および
              キャンセル規定は、各プランのご案内時に個別にお伝えいたします。
            </p>
          </div>
          <div>
            <h2 className="font-display text-lg text-ink">第3条（旅程の変更）</h2>
            <p className="mt-3">
              天候や交通状況、現地の事情により、安全のため旅程の一部を変更する場合が
              ございます。その際は可能な限り事前にご連絡いたします。
            </p>
          </div>
          <div>
            <h2 className="font-display text-lg text-ink">第4条（免責事項）</h2>
            <p className="mt-3">
              当社の責に帰さない事由により生じたお客様の損害について、当社は責任を
              負わないものとします。
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
