import Link from "next/link";
import { site } from "@/lib/site";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Mission",
  description: "TOMO LINKのミッション・ビジョン。私たちは、「正解を教えるコンサル」ではありません。",
};

export default function MissionPage() {
  const ceo = site.ceo;
  const missionVision = (site as { missionVision?: { mission: { title: string; description: string }; vision: { title: string; description: string } } }).missionVision;

  return (
    <div className="pt-20 lg:pt-0">
      {/* ページヘッダー */}
      <section className="bg-white py-16 lg:py-24">
        <div className="max-w-container mx-auto px-6 lg:px-12">
          <h1 className="text-4xl lg:text-5xl font-light text-text-primary">
            M<span className="text-primary">iss</span>ion
          </h1>
          <p className="text-sm text-text-secondary mt-2">ミッション</p>
        </div>
      </section>

      {/* 代表メッセージセクション */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-container mx-auto px-6 lg:px-12">
          <div className="flex flex-col lg:flex-row gap-10 lg:gap-20 items-start">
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
            <div className="w-full lg:w-3/5">
              <div className="mb-8">
                <p className="text-2xl lg:text-3xl font-medium text-text-primary">
                  <span className="text-primary">{ceo.name.split(' ')[0]}</span>{' '}
                  {ceo.name.split(' ').slice(1).join(' ')}
                </p>
                <p className="text-sm text-text-secondary mt-1">{ceo.title}</p>
              </div>

              <div className="border-t border-gray-200 pt-6">
                <p className="text-sm text-text-secondary mb-4">代表メッセージ ───</p>
                <div className="text-[15px] lg:text-base text-text-primary leading-[2] space-y-4">
                  {ceo.message.map((paragraph, index) => (
                    <p key={index}>{paragraph}</p>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Mission セクション */}
      <section className="py-16 lg:py-24 bg-bg-light">
        <div className="max-w-container mx-auto px-6 lg:px-12">
          <div className="flex flex-col lg:flex-row gap-10 lg:gap-20 items-start">
            <div className="lg:w-1/3">
              <h2 className="text-2xl lg:text-3xl font-light text-text-primary">
                Our M<span className="text-primary">iss</span>ion
              </h2>
            </div>
            <div className="lg:w-2/3">
              <h3 className="text-xl lg:text-2xl font-medium text-text-primary mb-4">
                {missionVision?.mission.title || "たいとる"}
              </h3>
              <p className="text-[15px] lg:text-base text-text-primary leading-[2]">
                {missionVision?.mission.description || "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaa aaaaaaaaaaaaaaaaaaaaaaaaaaaaaa aaaaaaaaaaa"}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Vision セクション */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-container mx-auto px-6 lg:px-12">
          <div className="flex flex-col lg:flex-row gap-10 lg:gap-20 items-start">
            <div className="lg:w-1/3">
              <h2 className="text-2xl lg:text-3xl font-light text-text-primary">
                Our V<span className="text-primary">is</span>ion
              </h2>
            </div>
            <div className="lg:w-2/3">
              <h3 className="text-xl lg:text-2xl font-medium text-text-primary mb-4">
                {missionVision?.vision.title || "たいとる"}
              </h3>
              <p className="text-[15px] lg:text-base text-text-primary leading-[2]">
                {missionVision?.vision.description || "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaa aaaaaaaaaaaaaaaaaaaaaaaaaaaaaa aaaaaaaaaaa"}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Careerセクション */}
      <section className="relative py-20 lg:py-32 overflow-hidden">
        {/* 背景: 緑の丘 */}
        <div className="absolute inset-0 bg-gradient-to-br from-sky-300 to-sky-200">
          <div className="absolute bottom-0 left-0 right-0 h-2/3 bg-gradient-to-t from-green-500 to-green-400 rounded-t-[100%]" />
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
    </div>
  );
}
