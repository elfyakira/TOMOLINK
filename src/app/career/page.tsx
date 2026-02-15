import { site } from "@/lib/site";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Career",
  description: "TOMO LINKの採用情報。",
};

export default function CareerPage() {
  const recruit = site.recruit;
  const values = (recruit as { values?: Array<{ title: string; description: string }> }).values || [
    { title: "aaaaa", description: "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa" },
    { title: "aaaaa", description: "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa" },
    { title: "aaaaa", description: "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa" },
    { title: "aaaaa", description: "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa" },
  ];

  return (
    <div className="pt-20 lg:pt-0">
      {/* ヒーローセクション */}
      <section className="bg-bg-light py-20 lg:py-32">
        <div className="max-w-container mx-auto px-6 lg:px-12">
          <div className="flex flex-col lg:flex-row gap-10 lg:gap-20 items-start">
            <div className="lg:w-1/2">
              <h1 className="text-3xl lg:text-5xl font-bold text-text-primary leading-tight">
                {recruit.catchphrase || "aaaaaaaaaa aaaaaaaaaa"}
              </h1>
            </div>
            <div className="lg:w-1/2">
              <p className="text-[15px] lg:text-base text-text-primary leading-[2]">
                {recruit.subCatchphrase || "aaaaaaaaaaaaaaaaaaaaaaaa aaaaaaaaaaaaaaaaaaaaaaaa"}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Value セクション */}
      <section className="py-20 lg:py-32 bg-bg-light">
        <div className="max-w-container mx-auto px-6 lg:px-12">
          <div className="flex flex-col lg:flex-row gap-10 lg:gap-20">
            {/* 左側: タイトル */}
            <div className="lg:w-1/3">
              <h2 className="text-3xl lg:text-4xl font-light text-text-primary">
                <span className="text-primary">Val</span>ue
              </h2>
              <p className="text-sm text-text-secondary mt-2">バリュー</p>
            </div>

            {/* 右側: バリュー一覧 */}
            <div className="lg:w-2/3">
              <div className="bg-white rounded-2xl p-8 lg:p-10">
                <div className="divide-y divide-gray-200">
                  {values.map((value, index) => (
                    <div key={index} className="py-6 first:pt-0 last:pb-0">
                      <h3 className="text-lg font-semibold text-text-primary mb-2">
                        {value.title}
                      </h3>
                      <p className="text-sm text-text-secondary leading-[1.8]">
                        {value.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
