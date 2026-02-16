import { site } from "@/lib/site";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Services",
  description: "TOMO LINKの事業内容。コンサルティング事業、人生キャリアメンタルサポート、物販代理店事業、サロン店舗運営。",
};

export default function ServicesPage() {
  const services = site.services;

  return (
    <div className="pt-20 lg:pt-0">
      {/* ページヘッダー */}
      <section className="bg-white py-16 lg:py-24">
        <div className="max-w-container mx-auto px-6 lg:px-12">
          <h1 className="text-4xl lg:text-5xl font-light text-text-primary">
            Ser<span className="text-primary">vi</span>ces
          </h1>
          <p className="text-sm text-text-secondary mt-2">事業内容</p>
        </div>
      </section>

      {/* What We Do セクション */}
      <section className="py-16 lg:py-24 bg-bg-light">
        <div className="max-w-container mx-auto px-6 lg:px-12">
          <div className="flex flex-col lg:flex-row gap-10 lg:gap-20 items-start">
            <div className="lg:w-1/3">
              <h2 className="text-3xl lg:text-4xl font-light text-text-primary">
                What We Do
              </h2>
              <p className="text-sm text-text-secondary mt-2">私たちがやっていること</p>
            </div>

            <div className="lg:w-2/3">
              <p className="text-[15px] lg:text-base text-text-primary leading-[2]">
                ああああああああああああああああああ
                ああああああああああああああああああ
                ああああああああああああああああ
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* サービス一覧セクション */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-container mx-auto px-6 lg:px-12">
          <div className="space-y-16 lg:space-y-24">
            {services.map((service, index) => (
              <div
                key={service.id}
                className="flex flex-col lg:flex-row gap-8 lg:gap-16 items-start pt-16 lg:pt-24 border-t border-gray-200 first:border-t-0 first:pt-0"
              >
                {/* テキスト */}
                <div className="w-full lg:w-1/2 order-2 lg:order-1">
                  <h3 className="text-primary text-sm font-medium mb-2">
                    {service.title}
                  </h3>
                  <p className="text-xl lg:text-2xl font-medium text-text-primary mb-4">
                    {service.description}
                  </p>
                  <p className="text-[15px] lg:text-base text-text-secondary leading-[2]">
                    ああああああああああああああああああ
                    ああああああああああああああああああ
                    ああああああああああああああああああ
                    あああ
                  </p>
                </div>

                {/* 画像 */}
                <div className="w-full lg:w-1/2 order-1 lg:order-2">
                  <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-gradient-to-br from-sky-200 to-sky-100">
                    {/* プレースホルダー画像 */}
                    <div className="absolute inset-0 flex items-end">
                      <div className="w-full h-1/2 bg-gradient-to-t from-green-500 to-green-400 rounded-t-[50%]" />
                    </div>
                    <div className="absolute top-1/4 right-1/4 w-20 h-12 bg-white rounded-full opacity-90" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
