"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { site } from "@/lib/site";

// ============================================================
// ヒーローセクション（オレンジグラデーション + 波線パターン）
// ============================================================
function HeroSection() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 300);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* オレンジグラデーション背景 */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary to-secondary" />

      {/* 波線パターン（SVG） */}
      <div className="absolute inset-0 overflow-hidden">
        <svg
          className="absolute bottom-0 right-0 w-full h-full opacity-30"
          viewBox="0 0 800 600"
          preserveAspectRatio="none"
        >
          {[...Array(20)].map((_, i) => (
            <path
              key={i}
              d={`M${800 - i * 40} 600 Q${600 - i * 30} ${400 - i * 10} ${400 - i * 20} ${200 - i * 5} T${0} ${0 - i * 10}`}
              fill="none"
              stroke="white"
              strokeWidth="1"
              opacity={0.3 - i * 0.01}
            />
          ))}
        </svg>
      </div>

      {/* コンテンツ */}
      <div className="relative z-10 w-full px-6 lg:px-12 pt-20">
        <div
          className={`max-w-container mx-auto transition-all duration-1000 ease-out ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <h1 className="text-[32px] lg:text-[56px] font-bold text-white leading-[1.3] tracking-wide">
            {site.company.catchphrase}
          </h1>
        </div>
      </div>
    </section>
  );
}

// ============================================================
// Missionセクション
// ============================================================
function MissionSection() {
  return (
    <section className="relative py-20 lg:py-32 overflow-hidden">
      {/* 背景: 左側白、右側オレンジグラデーション */}
      <div className="absolute inset-0">
        <div className="absolute left-0 top-0 w-full lg:w-1/2 h-full bg-white" />
        <div className="hidden lg:block absolute right-0 top-0 w-1/2 h-full bg-gradient-to-br from-primary to-secondary">
          {/* 波線パターン */}
          <svg
            className="absolute inset-0 w-full h-full opacity-20"
            viewBox="0 0 400 600"
            preserveAspectRatio="none"
          >
            {[...Array(15)].map((_, i) => (
              <path
                key={i}
                d={`M${400 - i * 25} 600 Q${300 - i * 15} ${400 - i * 10} ${200 - i * 10} ${200} T${0} ${0}`}
                fill="none"
                stroke="white"
                strokeWidth="1"
              />
            ))}
          </svg>
        </div>
      </div>

      <div className="relative z-10 max-w-container mx-auto px-6 lg:px-12">
        <div className="flex flex-col lg:flex-row gap-10 lg:gap-20 items-center">
          {/* 画像 */}
          <div className="w-full lg:w-2/5">
            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden bg-gradient-to-br from-primary to-secondary">
              {/* プレースホルダー画像（丘と雲） */}
              <div className="absolute inset-0 flex items-end">
                <div className="w-full h-2/3 bg-gradient-to-t from-green-500 to-green-400 rounded-t-[100%]" />
              </div>
              <div className="absolute top-1/4 right-1/4 w-20 h-12 bg-white rounded-full opacity-90" />
            </div>
          </div>

          {/* テキスト */}
          <div className="w-full lg:w-3/5 lg:pr-20">
            <h2 className="text-3xl lg:text-4xl font-light text-text-primary mb-2">
              M<span className="text-primary">iss</span>ion
            </h2>
            <p className="text-sm text-primary mb-8">私たちのミッション</p>

            <div className="text-[15px] lg:text-base text-text-primary leading-[2] whitespace-pre-line">
              {site.company.mission}
            </div>

            <div className="mt-10">
              <Link
                href="/mission"
                className="inline-block px-8 py-3 border border-primary text-primary rounded-btn text-sm hover:bg-primary hover:text-white transition-colors"
              >
                私たちについて
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ============================================================
// What We Doセクション
// ============================================================
function WhatWeDoSection() {
  return (
    <section className="py-20 lg:py-32 bg-bg-light">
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
  );
}

// ============================================================
// Servicesセクション
// ============================================================
function ServicesSection() {
  const services = site.services;

  return (
    <section className="py-20 lg:py-32 bg-white">
      <div className="max-w-container mx-auto px-6 lg:px-12">
        <div className="flex flex-col lg:flex-row gap-10 lg:gap-16">
          {/* 左側: タイトル */}
          <div className="lg:w-1/4">
            <h2 className="text-3xl lg:text-4xl font-light text-text-primary">
              Serv<span className="text-primary">ice</span>s
            </h2>
            <p className="text-sm text-text-secondary mt-2">事業内容</p>

            <div className="mt-8">
              <Link
                href="/services"
                className="inline-block px-8 py-3 border border-primary text-primary rounded-btn text-sm hover:bg-primary hover:text-white transition-colors"
              >
                事業内容について
              </Link>
            </div>
          </div>

          {/* 右側: サービス一覧 */}
          <div className="lg:w-3/4 space-y-8">
            {services.map((service, index) => (
              <div
                key={service.id}
                className="flex flex-col lg:flex-row gap-6 items-start"
              >
                {/* 画像 */}
                <div className="w-full lg:w-1/3">
                  <div className="relative aspect-[4/3] rounded-xl overflow-hidden bg-gradient-to-br from-sky-200 to-sky-100">
                    {/* プレースホルダー画像 */}
                    <div className="absolute inset-0 flex items-end">
                      <div className="w-full h-1/2 bg-gradient-to-t from-green-500 to-green-400 rounded-t-[50%]" />
                    </div>
                    <div className="absolute top-1/4 right-1/4 w-16 h-10 bg-white rounded-full opacity-90" />
                  </div>
                </div>

                {/* テキスト */}
                <div className="lg:w-2/3">
                  <h3 className="text-primary text-sm font-medium mb-1">
                    {service.title}
                  </h3>
                  <p className="text-lg font-medium text-text-primary mb-3">
                    {service.description}
                  </p>
                  <p className="text-sm text-text-secondary leading-[1.8]">
                    ああああああああああああああああああ
                    ああああああああああああああああああ
                    ああああああああああああああああああ
                    あああ
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ============================================================
// Blogセクション
// ============================================================
function BlogSection() {
  const news = site.news.slice(0, 3);

  return (
    <section className="py-20 lg:py-32 bg-white">
      <div className="max-w-container mx-auto px-6 lg:px-12">
        <div className="flex flex-col lg:flex-row gap-10 lg:gap-20">
          {/* 左側: ブログ一覧 */}
          <div className="lg:w-2/3">
            <div className="space-y-6">
              {news.map((item, index) => (
                <Link
                  key={index}
                  href={`/blog/${item.slug}`}
                  className="flex gap-6 items-start group pb-6 border-b border-gray-200"
                >
                  {/* 画像 */}
                  <div className="w-1/3 flex-shrink-0">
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
                    <h3 className="text-sm lg:text-base text-text-primary mt-1 group-hover:text-primary transition-colors">
                      {item.title}
                    </h3>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* 右側: タイトル */}
          <div className="lg:w-1/3 lg:order-first">
            <h2 className="text-3xl lg:text-4xl font-light text-text-primary">
              Bl<span className="text-primary">og</span>
            </h2>
            <p className="text-sm text-text-secondary mt-2">ブログ</p>

            <div className="mt-8">
              <Link
                href="/blog"
                className="inline-block px-8 py-3 border border-primary text-primary rounded-btn text-sm hover:bg-primary hover:text-white transition-colors"
              >
                ブログ一覧
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ============================================================
// Careerセクション
// ============================================================
function CareerSection() {
  return (
    <section className="relative py-20 lg:py-32 overflow-hidden">
      {/* 背景: 緑の丘 */}
      <div className="absolute inset-0 bg-gradient-to-br from-sky-300 to-sky-200">
        {/* 丘 */}
        <div className="absolute bottom-0 left-0 right-0 h-2/3 bg-gradient-to-t from-green-500 to-green-400 rounded-t-[100%]" />
        {/* 雲 */}
        <div className="absolute top-1/4 left-1/4 w-32 h-16 bg-white rounded-full opacity-80" />
        <div className="absolute top-1/3 right-1/3 w-24 h-12 bg-white rounded-full opacity-70" />
      </div>

      <div className="relative z-10 max-w-container mx-auto px-6 lg:px-12">
        <div className="flex flex-col lg:flex-row gap-10 lg:gap-20 items-center">
          {/* 左側: テキスト */}
          <div className="w-full lg:w-1/2 text-white">
            <h2 className="text-3xl lg:text-4xl font-light">
              <span className="text-primary">Ca</span>reer
            </h2>
            <p className="text-sm mt-2 text-white/80">採用情報</p>

            <h3 className="text-2xl lg:text-3xl font-medium mt-8 text-primary">
              たいとる
            </h3>

            <p className="text-sm leading-[2] mt-6 text-white/90">
              ああああああああああああああああああ
              ああああああああああああああああああ
              ああああああああああああああああああ
              ああああああああああああああああああ
              あああああああああ
            </p>

            <div className="mt-10">
              <Link
                href="/career"
                className="inline-block px-8 py-3 bg-white text-primary rounded-btn text-sm hover:bg-gray-100 transition-colors"
              >
                採用情報
              </Link>
            </div>
          </div>

          {/* 右側: 画像グリッド */}
          <div className="w-full lg:w-1/2">
            <div className="grid grid-cols-2 gap-4">
              {[1, 2, 3, 4].map((i) => (
                <div
                  key={i}
                  className="relative aspect-square rounded-xl overflow-hidden bg-gradient-to-br from-sky-200 to-sky-100"
                >
                  <div className="absolute inset-0 flex items-end">
                    <div className="w-full h-1/2 bg-gradient-to-t from-green-500 to-green-400 rounded-t-[50%]" />
                  </div>
                  <div className="absolute top-1/4 right-1/4 w-12 h-8 bg-white rounded-full opacity-90" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ============================================================
// メインページ
// ============================================================
export default function Home() {
  return (
    <>
      <HeroSection />
      <MissionSection />
      <WhatWeDoSection />
      <ServicesSection />
      <BlogSection />
      <CareerSection />
    </>
  );
}
