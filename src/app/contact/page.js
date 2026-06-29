"use client";

import { useState } from "react";
import SectionLabel from "@/components/SectionLabel";

const TOPICS = ["プランのご相談", "既存ご予約について", "取材・お仕事のご依頼", "その他"];

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <>
      <section className="border-b border-kraft bg-tan">
        <div className="mx-auto max-w-content px-5 py-20 sm:px-8 sm:py-28">
          <SectionLabel>お問い合わせ</SectionLabel>
          <h1 className="mt-4 max-w-2xl font-display text-4xl leading-relaxed text-ink sm:text-5xl">
            旅のご相談、
            <br />
            お気軽にお寄せください
          </h1>
          <p className="mt-6 max-w-xl font-body text-base leading-8 text-ink/70">
            通常2営業日以内に、担当スタッフよりご連絡いたします。お急ぎの場合はお電話でもご案内しております。
          </p>
        </div>
      </section>

      <section className="bg-washi">
        <div className="mx-auto grid max-w-content gap-14 px-5 py-20 sm:px-8 sm:py-24 md:grid-cols-[1fr_1.2fr]">
          <div>
            <h2 className="font-display text-2xl text-ink">直接のお問い合わせ</h2>
            <dl className="mt-8 flex flex-col gap-6 font-body text-sm leading-7 text-ink/75">
              <div>
                <dt className="text-xs tracking-wide text-akane">電話</dt>
                <dd className="mt-1">
                  <a href="tel:0120-489-021" className="hover:text-akane">
                    0120-489-021（フリーダイヤル）
                  </a>
                  <br />
                  受付時間: 平日 10:00〜18:00
                </dd>
              </div>
              <div>
                <dt className="text-xs tracking-wide text-akane">メール</dt>
                <dd className="mt-1">support@tabinooto.jp</dd>
              </div>
              <div>
                <dt className="text-xs tracking-wide text-akane">事務所</dt>
                <dd className="mt-1">
                  〒604-8401
                  <br />
                  京都府京都市中京区寺町通三条上る
                </dd>
              </div>
            </dl>
          </div>

          <div className="rounded-sm border border-kraft bg-tan p-6 sm:p-10">
            {submitted ? (
              <div className="flex h-full flex-col items-center justify-center gap-4 py-16 text-center">
                <span className="hanko" aria-hidden="true">
                  承
                </span>
                <h3 className="font-display text-xl text-ink">お問い合わせを受け付けました</h3>
                <p className="max-w-sm font-body text-sm leading-7 text-ink/70">
                  ご連絡いただきありがとうございます。担当スタッフより2営業日以内にご連絡いたします。
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                <div className="grid gap-6 sm:grid-cols-2">
                  <label className="flex flex-col gap-2">
                    <span className="font-body text-xs tracking-wide text-ink/70">
                      お名前
                    </span>
                    <input
                      type="text"
                      name="name"
                      required
                      className="rounded-sm border border-kraft bg-washi px-4 py-3 font-body text-sm text-ink focus:outline-none"
                      placeholder="山田 花子"
                    />
                  </label>
                  <label className="flex flex-col gap-2">
                    <span className="font-body text-xs tracking-wide text-ink/70">
                      メールアドレス
                    </span>
                    <input
                      type="email"
                      name="email"
                      required
                      className="rounded-sm border border-kraft bg-washi px-4 py-3 font-body text-sm text-ink focus:outline-none"
                      placeholder="hanako@example.com"
                    />
                  </label>
                </div>

                <label className="flex flex-col gap-2">
                  <span className="font-body text-xs tracking-wide text-ink/70">
                    お問い合わせの種類
                  </span>
                  <select
                    name="topic"
                    defaultValue={TOPICS[0]}
                    className="rounded-sm border border-kraft bg-washi px-4 py-3 font-body text-sm text-ink focus:outline-none"
                  >
                    {TOPICS.map((topic) => (
                      <option key={topic} value={topic}>
                        {topic}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="flex flex-col gap-2">
                  <span className="font-body text-xs tracking-wide text-ink/70">
                    お問い合わせ内容
                  </span>
                  <textarea
                    name="message"
                    required
                    rows={5}
                    className="rounded-sm border border-kraft bg-washi px-4 py-3 font-body text-sm text-ink focus:outline-none"
                    placeholder="ご相談内容をご記入ください"
                  />
                </label>

                <button
                  type="submit"
                  className="self-start rounded-full bg-akane px-8 py-3 font-body text-sm tracking-wide text-washi transition-colors hover:bg-akane-dark"
                >
                  送信する
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
