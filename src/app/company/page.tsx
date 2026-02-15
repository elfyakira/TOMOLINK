import { site } from "@/lib/site";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Company",
  description: "TOMO LINKの会社概要。",
};

export default function CompanyPage() {
  const company = site.company;
  const locations = site.locations;

  const companyInfo = [
    { label: "会社名", value: company.id || "aaaaaaaa" },
    {
      label: "所在地",
      value: locations.headquarters.address || "愛知県名古屋市　ピン",
      hasMap: true,
    },
    { label: "設立", value: company.established || "入れる" },
    {
      label: "事業内容",
      value: company.business || "いれる\nいれる\n入れる",
      multiline: true,
    },
    { label: "代表者", value: company.ceo || "入れる" },
  ];

  return (
    <div className="pt-20 lg:pt-0">
      {/* ページヘッダー */}
      <section className="bg-white py-16 lg:py-24">
        <div className="max-w-container mx-auto px-6 lg:px-12">
          <h1 className="text-4xl lg:text-5xl font-light text-text-primary">
            <span className="text-primary">Comp</span>any
          </h1>
          <p className="text-sm text-text-secondary mt-2">会社概要</p>
        </div>
      </section>

      {/* 会社概要テーブル */}
      <section className="py-16 lg:py-24 bg-bg-light">
        <div className="max-w-container mx-auto px-6 lg:px-12">
          <div className="bg-white rounded-2xl p-8 lg:p-12 shadow-sm">
            <div className="divide-y divide-gray-200">
              {companyInfo.map((item, index) => (
                <div
                  key={index}
                  className="py-6 lg:py-8 flex flex-col lg:flex-row lg:items-start gap-4 lg:gap-12"
                >
                  <div className="lg:w-1/4">
                    <span className="text-sm text-text-secondary">{item.label}</span>
                  </div>
                  <div className="lg:w-3/4">
                    {item.hasMap ? (
                      <div>
                        <p className="text-[15px] lg:text-base text-text-primary mb-4">
                          {item.value}
                        </p>
                        {/* 地図プレースホルダー */}
                        <div className="relative aspect-[16/9] lg:aspect-[2/1] rounded-lg overflow-hidden bg-gray-100 mb-4">
                          <div className="absolute inset-0 flex items-center justify-center">
                            <div className="w-full h-full bg-gradient-to-br from-gray-200 to-gray-300 flex items-center justify-center">
                              <div className="text-center">
                                <div className="w-12 h-12 mx-auto mb-2 rounded-full bg-primary/20 flex items-center justify-center">
                                  <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                  </svg>
                                </div>
                                <p className="text-sm text-text-secondary">地図</p>
                              </div>
                            </div>
                          </div>
                        </div>
                        <p className="text-sm text-text-secondary">
                          aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa
                        </p>
                      </div>
                    ) : item.multiline ? (
                      <div className="text-[15px] lg:text-base text-text-primary whitespace-pre-line">
                        {item.value}
                      </div>
                    ) : (
                      <p className="text-[15px] lg:text-base text-text-primary">
                        {item.value}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
