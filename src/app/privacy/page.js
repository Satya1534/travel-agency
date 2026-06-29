import SectionLabel from "@/components/SectionLabel";

export const metadata = {
  title: "プライバシーポリシー | 旅の音",
};

export default function PrivacyPage() {
  return (
    <section className="bg-washi">
      <div className="mx-auto max-w-content px-5 py-20 sm:px-8 sm:py-28">
        <SectionLabel>プライバシーポリシー</SectionLabel>
        <h1 className="mt-4 font-display text-4xl text-ink sm:text-5xl">
          個人情報の取り扱いについて
        </h1>

        <div className="mt-12 flex max-w-2xl flex-col gap-8 font-body text-sm leading-7 text-ink/75">
          <p>
            旅の音（以下「当社」）は、お客様からお預かりする個人情報を、旅の手配および
            ご案内の目的にのみ利用し、適切に管理いたします。
          </p>
          <div>
            <h2 className="font-display text-lg text-ink">取得する情報</h2>
            <p className="mt-3">
              お問い合わせやご予約の際にご入力いただく、お名前、メールアドレス、
              電話番号、ご相談内容を取得いたします。
            </p>
          </div>
          <div>
            <h2 className="font-display text-lg text-ink">利用目的</h2>
            <p className="mt-3">
              旅程のご案内、ご予約の確認、お問い合わせへの回答、および季節の
              ご案内（ニュースレター）の配信に利用いたします。
            </p>
          </div>
          <div>
            <h2 className="font-display text-lg text-ink">第三者への提供</h2>
            <p className="mt-3">
              旅程の手配に必要な範囲で、提携する宿・ガイドにお客様情報を共有する
              場合がございますが、それ以外の第三者への提供は行いません。
            </p>
          </div>
          <div>
            <h2 className="font-display text-lg text-ink">お問い合わせ</h2>
            <p className="mt-3">
              個人情報の取り扱いに関するお問い合わせは support@tabinooto.jp
              までご連絡ください。
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
