import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-kraft bg-ink text-washi/90">
      <div className="mx-auto grid max-w-content gap-12 px-5 py-16 sm:px-8 md:grid-cols-[1.3fr_1fr_1.3fr_1.3fr]">
        <div>
          <Link href="/" className="flex items-center gap-3">
            <span className="hanko border-washi/70 text-washi/90" aria-hidden="true">
              旅
            </span>
            <span className="font-display text-xl tracking-widish">旅の音</span>
          </Link>
          <p className="mt-4 max-w-xs font-body text-sm leading-7 text-washi/70">
            混雑した観光地を巡るのではなく、土地の時間に合わせてゆっくりと旅する。旅の音は、そんな旅のかたちをご提案します。
          </p>
          <div className="mt-6 flex gap-4 font-body text-xs tracking-wide text-washi/60">
            <a href="https://instagram.com/tabinooto_jp" className="hover:text-akane">
              インスタグラム
            </a>
            <a href="https://twitter.com/tabinooto_jp" className="hover:text-akane">
              エックス
            </a>
            <a href="https://youtube.com/tabinooto_japan" className="hover:text-akane">
              ユーチューブ
            </a>
          </div>
        </div>

        <div>
          <h3 className="font-display text-sm tracking-wides text-akane">リンク一覧</h3>
          <ul className="mt-5 flex flex-col gap-3 font-body text-sm text-washi/75">
            <li>
              <Link href="/" className="hover:text-washi">
                ホーム
              </Link>
            </li>
            <li>
              <Link href="/plans" className="hover:text-washi">
                旅のプラン
              </Link>
            </li>
            <li>
              <Link href="/about" className="hover:text-washi">
                私たちについて
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-washi">
                お問い合わせ
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="font-display text-sm tracking-wides text-akane">お問い合わせ</h3>
          <ul className="mt-5 flex flex-col gap-3 font-body text-sm leading-6 text-washi/75">
            <li>宛先: support@tabinooto.jp</li>
            <li>
              <a href="tel:0120-489-021" className="hover:text-washi">
                0120-489-021（フリーダイヤル）
              </a>
            </li>
            <li>受付時間: 平日 10:00〜18:00</li>
            <li>住所: 〒604-8401 京都府京都市中京区寺町通三条上る</li>
          </ul>
        </div>

        <div>
          <h3 className="font-display text-sm tracking-wides text-akane">ニュースレター</h3>
          <p className="mt-5 font-body text-sm leading-6 text-washi/70">
            季節の旅のご案内や、新しいプランの情報を月に一度お届けします。
          </p>
          <form className="mt-4 flex overflow-hidden rounded-full border border-washi/30">
            <input
              type="email"
              placeholder="メールアドレス"
              aria-label="メールアドレス"
              className="w-full bg-transparent px-4 py-2 font-body text-sm text-washi placeholder:text-washi/40 focus:outline-none"
            />
            <button
              type="submit"
              className="shrink-0 bg-akane px-4 py-2 font-body text-sm text-washi transition-colors hover:bg-akane-dark"
            >
              登録
            </button>
          </form>
        </div>
      </div>

      <div className="border-t border-washi/15">
        <div className="mx-auto flex max-w-content flex-col gap-3 px-5 py-6 text-xs text-washi/50 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p>© 2026 旅の音. 無断転載を禁じます。</p>
          <div className="flex gap-5">
            <Link href="/privacy" className="hover:text-washi/80">
              プライバシーポリシー
            </Link>
            <Link href="/terms" className="hover:text-washi/80">
              利用規約
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
