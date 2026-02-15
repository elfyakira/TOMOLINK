import Link from "next/link";
import { site } from "@/lib/site";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Blog",
  description: "TOMO LINKのブログ。",
};

export default function BlogPage() {
  const news = site.news;

  return (
    <div className="pt-20 lg:pt-0">
      {/* ページヘッダー */}
      <section className="bg-white py-16 lg:py-24">
        <div className="max-w-container mx-auto px-6 lg:px-12">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
            <div>
              <h1 className="text-4xl lg:text-5xl font-light text-text-primary">
                Bl<span className="text-primary">og</span>
              </h1>
              <p className="text-sm text-text-secondary mt-2">ブログ</p>
            </div>
          </div>
        </div>
      </section>

      {/* ブログ一覧 */}
      <section className="py-16 lg:py-24 bg-bg-light">
        <div className="max-w-container mx-auto px-6 lg:px-12">
          <div className="space-y-6">
            {news.map((item, index) => (
              <Link
                key={index}
                href={`/blog/${item.slug}`}
                className="flex gap-6 lg:gap-10 items-start group bg-white rounded-xl p-4 lg:p-6 transition-shadow hover:shadow-md"
              >
                {/* 画像 */}
                <div className="w-1/3 lg:w-1/4 flex-shrink-0">
                  <div className="relative aspect-[16/10] rounded-lg overflow-hidden bg-gradient-to-br from-sky-200 to-sky-100">
                    <div className="absolute inset-0 flex items-end">
                      <div className="w-full h-1/2 bg-gradient-to-t from-green-500 to-green-400 rounded-t-[50%]" />
                    </div>
                    <div className="absolute top-1/4 right-1/4 w-12 h-8 bg-white rounded-full opacity-90" />
                  </div>
                </div>

                {/* テキスト */}
                <div className="flex-1">
                  <span className="text-xs text-text-secondary">{item.category}</span>
                  <h2 className="text-sm lg:text-base text-text-primary mt-1 group-hover:text-primary transition-colors line-clamp-2">
                    {item.title}
                  </h2>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
