import type { Metadata } from "next";
import SiteChrome from "@/components/SiteChrome";
import RecruitContent from "@/components/RecruitContent";
import { companyInfo } from "@/data/works";

export const metadata: Metadata = {
  title: "採用情報 | 制作部アシスタント（業務委託・未経験OK）募集",
  description:
    "制作部アシスタント（業務委託・未経験OK）を募集しています。都内近郊にお住まいで、ドラマ・映画制作に興味があり、普通自動車免許をお持ちの方へ。制作部スタッフ・マネージャーも募集中です。",
  openGraph: {
    title: `採用情報 | ${companyInfo.shortName}`,
    description:
      "制作部アシスタント（業務委託・未経験OK）、制作部スタッフ、マネージャーを募集中。都内近郊の各撮影現場。",
  },
};

const jobDescription = [
  "<p>制作部アシスタント（業務委託）</p>",
  "<p>契約形態：業務委託</p>",
  "<p>業務内容：ドラマ・映画などの撮影現場で、制作部のアシスタント業務をお願いします。現場進行の補助、ロケ地や車両まわりのサポート、書類や香盤表の準備などが中心です。</p>",
  "<p>求める人物像：</p>",
  "<ul>",
  "<li>ドラマ・映画制作に興味がある方</li>",
  "<li>都内近郊にお住まいの方</li>",
  "<li>普通自動車免許があり、運転できる方</li>",
  "<li>未経験の方も歓迎します</li>",
  "<li>PCはWord・Excelの基本操作ができれば大丈夫です</li>",
  "</ul>",
  "<p>活動場所：都内近郊の各撮影現場（八王子近郊でなくてもOK）</p>",
  "<p>報酬：経験・稼働日数に応じて相談</p>",
  "<p>応募方法：「応募する」ボタンからメールでご応募ください。稼働開始可能日（いつから働けるか）と、稼働可能な曜日・頻度をお知らせください。</p>",
].join("");

const jobPosting = {
  "@context": "https://schema.org",
  "@type": "JobPosting",
  title: "制作部アシスタント（業務委託）",
  description: jobDescription,
  datePosted: "2027-01-01",
  validThrough: "2027-04-01",
  employmentType: "CONTRACTOR",
  hiringOrganization: {
    "@type": "Organization",
    name: "株式会社ALMONDBAGGER",
    sameAs: "https://www.almondbagger.com",
    logo: "https://www.almondbagger.com/logo.png",
  },
  jobLocation: {
    "@type": "Place",
    address: {
      "@type": "PostalAddress",
      addressRegion: "東京都",
      addressCountry: "JP",
    },
  },
  applicantLocationRequirements: {
    "@type": "AdministrativeArea",
    name: "東京都および近郊",
  },
  url: "https://www.almondbagger.com/recruit#contract",
};

export default function RecruitPage() {
  return (
    <SiteChrome>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jobPosting) }}
      />
      <RecruitContent />
    </SiteChrome>
  );
}
