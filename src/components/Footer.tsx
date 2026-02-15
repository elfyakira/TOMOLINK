import Link from "next/link";

// アクセント文字をオレンジにするヘルパー関数
function AccentText({
  text,
  accentStart,
  accentEnd,
}: {
  text: string;
  accentStart: number;
  accentEnd: number;
}) {
  const before = text.slice(0, accentStart);
  const accent = text.slice(accentStart, accentEnd);
  const after = text.slice(accentEnd);
  return (
    <>
      {before}
      <span className="text-primary">{accent}</span>
      {after}
    </>
  );
}

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-footer">
      {/* CTA Section */}
      <div className="max-w-container mx-auto px-6 lg:px-12 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-6">
          {/* Career Card */}
          <Link
            href="/career"
            className="block bg-white rounded-2xl p-10 lg:p-12 text-center transition-shadow hover:shadow-lg group"
          >
            <h3 className="text-3xl lg:text-4xl font-light mb-2 text-text-primary">
              <AccentText text="Career" accentStart={0} accentEnd={2} />
            </h3>
            <p className="text-sm text-text-secondary">採用情報</p>
          </Link>

          {/* Contact Card */}
          <Link
            href="/contact"
            className="block bg-white rounded-2xl p-10 lg:p-12 text-center transition-shadow hover:shadow-lg group"
          >
            <h3 className="text-3xl lg:text-4xl font-light mb-2 text-text-primary">
              <span className="text-text-primary">Con</span>
              <span className="text-primary">ta</span>
              <span className="text-text-primary">ct</span>
            </h3>
            <p className="text-sm text-text-secondary">お問い合わせ</p>
          </Link>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-white/10 py-6 text-center">
        <p className="text-xs text-white/50">
          &copy; {currentYear} TOMO LINK. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}
