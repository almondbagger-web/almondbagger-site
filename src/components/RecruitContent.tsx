"use client";

import { type FormEvent, useState } from "react";
import Link from "next/link";
import { Mail, Send } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import CosmicGoldParticles from "@/components/CosmicGoldParticles";
import { companyInfo } from "@/data/works";
import { cn } from "@/lib/utils";

const reasons = [
  {
    no: "01",
    title: "第一線の現場経験",
    body: "商業映画・Netflix・地上波ドラマの第一線の現場を経験できる。",
  },
  {
    no: "02",
    title: "自社DX × AIで効率化",
    body: "自社開発DXツール（『AB式ロケ地図ツクール』『YUMI-CHA』）やAI Previsを導入し、旧態依然としたアナログ業務を徹底効率化。",
  },
  {
    no: "03",
    title: "幅広いキャリアパス",
    body: "制作部からAIクリエイティブ・IPプロデュースまで幅広いキャリアパス。",
  },
] as const;

type PositionRow = { label: string; value: string };

type Position = {
  id: string;
  title: string;
  badge?: string;
  rows: PositionRow[];
  applyRole: string;
};

const positions: Position[] = [
  {
    id: "contract",
    title: "制作部アシスタント（業務委託）",
    badge: "業務委託・未経験OK",
    rows: [
      { label: "契約形態", value: "業務委託" },
      {
        label: "業務内容",
        value:
          "ドラマ・映画などの撮影現場で、制作部のアシスタント業務をお願いします。現場進行の補助、ロケ地や車両まわりのサポート、書類や香盤表の準備などが中心です。",
      },
      {
        label: "求める人物像",
        value:
          "・ドラマ・映画制作に興味がある方\n・都内近郊にお住まいの方\n・普通自動車免許があり、運転できる方\n・未経験の方も歓迎します\n・PCはWord・Excelの基本操作ができれば大丈夫です",
      },
      { label: "活動場所", value: "都内近郊の各撮影現場（八王子近郊でなくてもOK）" },
      { label: "報酬", value: "経験・稼働日数に応じて相談" },
      {
        label: "応募方法",
        value:
          "「応募する」ボタンからメールでご応募ください。稼働開始可能日（いつから働けるか）と、稼働可能な曜日・頻度をお知らせください。",
      },
    ],
    applyRole: "制作部アシスタント（業務委託）",
  },
  {
    id: "production",
    title: "制作部スタッフ（現場進行・ロケーションコーディネート）",
    rows: [
      {
        label: "業務内容",
        value:
          "映画・ドラマ・配信作品・CM・企業映像のロケハン、撮影許可申請（道路使用・警察・自治体協議）、香盤管理、撮影現場の統括進行、ロケ地オーナー様との調整業務。",
      },
      {
        label: "求める人物像",
        value:
          "映画・ドラマ制作に興味がある方、周囲と円滑にコミュニケーションが取れる方（未経験・アシスタント志望も歓迎／普通自動車免許あれば尚可）。",
      },
    ],
    applyRole: "制作部スタッフ",
  },
  {
    id: "manager",
    title: "マネージャー（クリエイター・アーティスト・IPマネジメント）",
    rows: [
      {
        label: "業務内容",
        value:
          "所属アーティスト・AIクリエイター・タレント（AKBB・YUMITA等）のスケジュール管理、クライアント窓口・営業推進、SNS（YouTube/TikTok）プロモーション企画、タイアップ案件の進行管理。",
      },
      {
        label: "求める人物像",
        value:
          "エンタメ・SNSトレンドへの感度が高い方、クリエイターの魅力を世の中に広めるプロデュース意欲のある方（芸能マネージャーや広告・SNS運用経験者優遇）。",
      },
    ],
    applyRole: "マネージャー",
  },
];

const roleOptions = [
  "制作部アシスタント（業務委託）",
  "制作部スタッフ",
  "マネージャー",
  "カジュアル面談希望",
] as const;

const contractApplyBody = [
  "お名前：",
  "年齢：",
  "連絡先：",
  "運転免許の有無：",
  "稼働開始可能日（いつから働けるか）：",
  "稼働可能な曜日・頻度：",
  "志望動機：",
  "",
].join("\n");

function applyMailto(role: string, body?: string) {
  const subject =
    role === "制作部アシスタント（業務委託）"
      ? "【応募】制作部アシスタント（業務委託）"
      : `【応募】${role}`;
  const text =
    body ??
    [
      `希望職種：${role}`,
      "お名前：",
      "年齢：",
      "連絡先：",
      "運転免許の有無：",
      "稼働開始可能日（いつから働けるか）：",
      "稼働可能な曜日・頻度：",
      "志望動機：",
      "",
    ].join("\n");
  return `${companyInfo.emailHref}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(text)}`;
}

const contractApplyMail = applyMailto(
  "制作部アシスタント（業務委託）",
  contractApplyBody,
);

type FormState = {
  name: string;
  email: string;
  phone: string;
  startDate: string;
  availability: string;
  role: string;
  message: string;
};

const initial: FormState = {
  name: "",
  email: "",
  phone: "",
  startDate: "",
  availability: "",
  role: "制作部アシスタント（業務委託）",
  message: "",
};

export default function RecruitContent() {
  const [form, setForm] = useState<FormState>(initial);
  const [submitted, setSubmitted] = useState(false);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const subject =
      form.role === "制作部アシスタント（業務委託）"
        ? "【応募】制作部アシスタント（業務委託）"
        : `【応募】${form.role}`;
    const body = [
      `希望職種：${form.role}`,
      `お名前：${form.name}`,
      `メールアドレス：${form.email}`,
      `電話番号：${form.phone || "（未記入）"}`,
      `稼働開始可能日（いつから働けるか）：${form.startDate || "（未記入）"}`,
      `稼働可能な曜日・頻度：${form.availability || "（未記入）"}`,
      "",
      "自己PR・ご質問など：",
      form.message || "",
      "",
    ].join("\n");
    window.location.assign(
      `${companyInfo.emailHref}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`,
    );
    setSubmitted(true);
  };

  return (
    <>
      <section className="relative overflow-hidden border-b border-white/10 cosmic-sunrise text-white">
        <div className="pointer-events-none absolute inset-0 cosmic-rays opacity-70" aria-hidden />
        <div className="pointer-events-none absolute inset-0 tech-grid-dark opacity-35" />
        <CosmicGoldParticles intensity="hero" />
        <div className="relative z-[2] mx-auto max-w-6xl section-pad py-20 md:py-28">
          <p className="font-display text-[0.7rem] font-extrabold tracking-[0.2em] text-gold">
            RECRUIT
          </p>
          <h1 className="mt-6 max-w-4xl font-serif text-[clamp(1.75rem,4.5vw,3rem)] font-bold leading-[1.35] tracking-wide">
            現場の熱量と、テクノロジーの力で、
            <br className="hidden sm:block" />
            映像制作の未来をつくる。
          </h1>
          <p className="mt-8 max-w-2xl text-sm leading-relaxed text-white/70 md:text-base">
            20年の映画・ドラマ制作部の規律 × 最先端AI・DXツール。次世代クリエイティブプロダクションで、あなたのキャリアを広げませんか。
          </p>
          <a href="#recruit-form" className="btn-on-dark mt-10 inline-flex">
            応募・面談を申し込む
          </a>
        </div>
      </section>

      <section
        aria-labelledby="reasons-heading"
        className="relative bg-surface section-y"
      >
        <div className="mx-auto max-w-6xl section-pad">
          <SectionHeading
            english="WHY US"
            japanese="私たちが選ばれる理由"
            id="reasons-heading"
            tone="gold"
          />
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {reasons.map((item) => (
              <article key={item.no} className="gold-frame p-6 md:p-7">
                <p className="font-display text-2xl font-black tracking-tighter text-gold">
                  {item.no}
                </p>
                <h3 className="mt-4 font-serif text-lg font-bold leading-snug tracking-wide text-foreground">
                  {item.title}
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-muted">
                  {item.body}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        aria-labelledby="positions-heading"
        className="relative bg-background section-y"
      >
        <div className="mx-auto max-w-6xl section-pad">
          <SectionHeading
            english="OPEN POSITIONS"
            japanese="募集職種"
            id="positions-heading"
          />
          <div className="mt-12 space-y-8">
            {positions.map((pos) => (
              <article
                key={pos.id}
                id={pos.id}
                className="gold-frame scroll-mt-28 overflow-hidden"
              >
                <div className="border-b border-slate-300/70 bg-white/80 px-6 py-5 md:px-8 backdrop-blur-sm">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="font-display text-[0.65rem] font-extrabold tracking-[0.16em] text-gold">
                      POSITION
                    </p>
                    {pos.badge ? (
                      <span className="tag-chip tag-chip--red">{pos.badge}</span>
                    ) : null}
                  </div>
                  <h3 className="mt-2 font-serif text-xl font-bold tracking-wide text-foreground md:text-2xl">
                    {pos.id === "contract" ? (
                      <>
                        制作部アシスタント
                        <span className="inline-block">（業務委託）</span>
                      </>
                    ) : (
                      pos.title
                    )}
                  </h3>
                </div>
                <dl className="divide-y divide-border text-sm">
                  {pos.rows.map((row) => (
                    <div
                      key={row.label}
                      className="grid gap-1 px-6 py-4 md:grid-cols-[8.5rem_minmax(0,1fr)] md:gap-0 md:px-0 md:py-0"
                    >
                      <dt className="font-medium tracking-wide text-muted md:bg-surface/80 md:px-8 md:py-4">
                        {row.label}
                      </dt>
                      <dd className="whitespace-pre-line leading-relaxed text-foreground md:px-8 md:py-4">
                        {row.value}
                      </dd>
                    </div>
                  ))}
                </dl>
                <div className="border-t border-border px-6 py-5 md:px-8">
                  <a
                    href={
                      pos.id === "contract"
                        ? contractApplyMail
                        : applyMailto(pos.applyRole)
                    }
                    className="btn-dark min-h-11 w-full sm:w-auto"
                  >
                    <Mail className="h-4 w-4" />
                    応募する
                  </a>
                  <p className="mt-3 text-xs leading-relaxed text-muted">
                    メールアプリが開きます。送信先は {companyInfo.email} です。
                  </p>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-14 max-w-3xl border-l-2 border-gold pl-6">
            <h3 className="font-serif text-lg font-bold tracking-wide text-foreground">
              勤務地・待遇
            </h3>
            <dl className="mt-4 space-y-3 text-sm leading-relaxed text-muted">
              <div>
                <dt className="font-medium text-foreground">勤務地</dt>
                <dd className="mt-1">
                  {companyInfo.postal} {companyInfo.address}
                  （各撮影現場・リモート併用相談可）
                </dd>
              </div>
              <div>
                <dt className="font-medium text-foreground">会社</dt>
                <dd className="mt-1">
                  {companyInfo.name}／{companyInfo.representative}
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      <section
        id="recruit-form"
        aria-labelledby="recruit-form-heading"
        className="relative scroll-mt-24 bg-surface section-y md:scroll-mt-28"
      >
        <div className="mx-auto max-w-6xl section-pad">
          <SectionHeading
            english="APPLY"
            japanese="応募・カジュアル面談"
            id="recruit-form-heading"
            tone="gold"
          />
          <p className="mt-8 max-w-2xl text-sm leading-relaxed text-muted md:text-base">
            まずは話を聞いてみたい方も歓迎です。希望職種を選択のうえ、お気軽にご応募ください。
            下のボタンからメールアプリが開き、{companyInfo.email} 宛の応募メールを作成できます。
          </p>

          <div className="glass-panel mt-12 p-6 md:p-10">
            {submitted ? (
              <div className="flex min-h-[280px] flex-col items-center justify-center text-center">
                <Mail className="mb-4 h-10 w-10 text-gold" />
                <h3 className="font-serif text-xl font-medium tracking-wide">
                  メールアプリで送信してください
                </h3>
                <p className="mt-3 max-w-md text-sm leading-relaxed text-muted">
                  入力内容を入れたメールを作成しています。メールアプリが開いたら、内容を確認して送信してください。
                  <br />
                  開かない場合は、{companyInfo.email} 宛に直接お送りください。
                </p>
                <a
                  href={applyMailto(form.role)}
                  className="btn-dark mt-8 min-h-11"
                >
                  <Mail className="h-4 w-4" />
                  メールアプリをもう一度開く
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setForm(initial);
                  }}
                  className="btn-gold-outline mt-4 min-h-11"
                >
                  フォームに戻る
                </button>
              </div>
            ) : (
              <form onSubmit={onSubmit} className="space-y-5">
                <div className="grid gap-5 md:grid-cols-2">
                  <label className="block space-y-2">
                    <span className="text-[0.78rem] font-medium tracking-wide text-muted">
                      お名前 <span className="text-gold">*</span>
                    </span>
                    <input
                      required
                      className="field-lux"
                      value={form.name}
                      onChange={(e) =>
                        setForm((f) => ({ ...f, name: e.target.value }))
                      }
                      placeholder="山田 太郎"
                    />
                  </label>
                  <label className="block space-y-2">
                    <span className="text-[0.78rem] font-medium tracking-wide text-muted">
                      希望職種 <span className="text-gold">*</span>
                    </span>
                    <select
                      required
                      className="field-lux"
                      value={form.role}
                      onChange={(e) =>
                        setForm((f) => ({ ...f, role: e.target.value }))
                      }
                    >
                      {roleOptions.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </label>
                </div>
                <div className="grid gap-5 md:grid-cols-2">
                  <label className="block space-y-2">
                    <span className="text-[0.78rem] font-medium tracking-wide text-muted">
                      メールアドレス <span className="text-gold">*</span>
                    </span>
                    <input
                      required
                      type="email"
                      className="field-lux"
                      value={form.email}
                      onChange={(e) =>
                        setForm((f) => ({ ...f, email: e.target.value }))
                      }
                      placeholder="you@example.com"
                    />
                  </label>
                  <label className="block space-y-2">
                    <span className="text-[0.78rem] font-medium tracking-wide text-muted">
                      電話番号
                    </span>
                    <input
                      className="field-lux"
                      value={form.phone}
                      onChange={(e) =>
                        setForm((f) => ({ ...f, phone: e.target.value }))
                      }
                      placeholder="090-0000-0000"
                    />
                  </label>
                </div>
                <div className="grid gap-5 md:grid-cols-2">
                  <label className="block space-y-2">
                    <span className="text-[0.78rem] font-medium tracking-wide text-muted">
                      いつから働けますか
                    </span>
                    <input
                      className="field-lux"
                      value={form.startDate}
                      onChange={(e) =>
                        setForm((f) => ({ ...f, startDate: e.target.value }))
                      }
                      placeholder="例：すぐに／2月上旬から"
                    />
                  </label>
                  <label className="block space-y-2">
                    <span className="text-[0.78rem] font-medium tracking-wide text-muted">
                      稼働できる曜日・頻度
                    </span>
                    <input
                      className="field-lux"
                      value={form.availability}
                      onChange={(e) =>
                        setForm((f) => ({ ...f, availability: e.target.value }))
                      }
                      placeholder="例：平日中心／週3日程度"
                    />
                  </label>
                </div>
                <label className="block space-y-2">
                  <span className="text-[0.78rem] font-medium tracking-wide text-muted">
                    自己PR・ご質問など
                  </span>
                  <textarea
                    rows={6}
                    className={cn("field-lux", "resize-y")}
                    value={form.message}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, message: e.target.value }))
                    }
                    placeholder="経歴の概要、興味のある領域、質問など、差し支えのない範囲でご記入ください。"
                  />
                </label>
                <div className="flex flex-col gap-4 pt-2 sm:flex-row sm:items-center sm:justify-between">
                  <Link
                    href="/privacy"
                    className="text-[0.78rem] text-muted underline-offset-4 transition-colors hover:text-foreground hover:underline"
                  >
                    プライバシーポリシー
                  </Link>
                  <button type="submit" className="btn-dark min-h-11 w-full sm:w-auto">
                    <Send className="h-4 w-4" />
                    メールで応募する
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
