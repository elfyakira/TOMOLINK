"use client";

import { useState } from "react";
import Link from "next/link";

// お問い合わせ種別
const CONTACT_TYPES = [
  "サービスについて",
  "採用について",
  "その他",
];

export default function ContactPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateForm = (formData: FormData) => {
    const newErrors: Record<string, string> = {};

    const name = formData.get("name") as string;
    const email = formData.get("email") as string;
    const message = formData.get("message") as string;
    const agree = formData.get("agree");

    if (!name?.trim()) newErrors.name = "お名前を入力してください";
    if (!email?.trim()) {
      newErrors.email = "メールアドレスを入力してください";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = "メールアドレスの形式が正しくありません";
    }
    if (!message?.trim()) {
      newErrors.message = "お問い合わせ内容を入力してください";
    }
    if (!agree) newErrors.agree = "個人情報取扱についての同意が必要です";

    return newErrors;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const newErrors = validateForm(formData);

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setIsSubmitting(true);
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setIsSubmitting(false);
    setIsSubmitted(true);
  };

  if (isSubmitted) {
    return (
      <div className="pt-20 lg:pt-0">
        <section className="min-h-[60vh] flex items-center justify-center py-16">
          <div className="text-center px-4">
            <h2 className="text-2xl lg:text-[28px] font-bold text-text-primary mb-6">
              お問い合わせありがとうございます
            </h2>
            <div className="text-[15px] lg:text-base text-text-primary leading-[1.8] mb-10">
              <p>お問い合わせを受け付けました。</p>
              <p>担当者より折り返しご連絡いたします。</p>
            </div>
            <Link
              href="/"
              className="inline-block bg-primary text-white px-8 py-3.5 rounded-btn hover:bg-primary-dark transition-colors"
            >
              トップページへ戻る
            </Link>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="pt-20 lg:pt-0">
      {/* ページヘッダー */}
      <section className="bg-white py-16 lg:py-24">
        <div className="max-w-container mx-auto px-6 lg:px-12">
          <div className="flex flex-col lg:flex-row gap-10 lg:gap-20 items-start">
            <div className="lg:w-1/3">
              <h1 className="text-4xl lg:text-5xl font-light text-text-primary">
                Con<span className="text-primary">ta</span>ct
              </h1>
              <p className="text-sm text-text-secondary mt-2">お問い合わせ</p>
            </div>

            <div className="lg:w-2/3">
              <p className="text-[15px] lg:text-base text-text-secondary leading-[2] mb-8">
                aaaaaaaaaaaaaaaaaaaaaaaaaaaaaa
                aaaaaaaaaaaaaaaaaaaaaaaaaaaaaa
              </p>

              {/* フォーム */}
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* お名前 */}
                <div>
                  <label className="block text-sm text-text-primary mb-2">
                    お名前
                  </label>
                  <input
                    type="text"
                    name="name"
                    className={`w-full h-12 px-4 border rounded-lg text-base ${
                      errors.name ? "border-red-500" : "border-gray-200"
                    } focus:border-primary focus:outline-none transition-colors`}
                  />
                  {errors.name && (
                    <p className="mt-1 text-xs text-red-500">{errors.name}</p>
                  )}
                </div>

                {/* 会社名 */}
                <div>
                  <label className="block text-sm text-text-primary mb-2">
                    会社名
                  </label>
                  <input
                    type="text"
                    name="company"
                    className="w-full h-12 px-4 border border-gray-200 rounded-lg text-base focus:border-primary focus:outline-none transition-colors"
                  />
                </div>

                {/* メールアドレス */}
                <div>
                  <label className="block text-sm text-text-primary mb-2">
                    メールアドレス
                  </label>
                  <input
                    type="email"
                    name="email"
                    className={`w-full h-12 px-4 border rounded-lg text-base ${
                      errors.email ? "border-red-500" : "border-gray-200"
                    } focus:border-primary focus:outline-none transition-colors`}
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs text-red-500">{errors.email}</p>
                  )}
                </div>

                {/* 電話番号 */}
                <div>
                  <label className="block text-sm text-text-primary mb-2">
                    電話番号
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    className="w-full h-12 px-4 border border-gray-200 rounded-lg text-base focus:border-primary focus:outline-none transition-colors"
                  />
                </div>

                {/* お問い合わせ種別 */}
                <div>
                  <label className="block text-sm text-text-primary mb-2">
                    お問い合わせ種別
                  </label>
                  <select
                    name="type"
                    className="w-full h-12 px-4 border border-gray-200 rounded-lg text-base focus:border-primary focus:outline-none transition-colors bg-white"
                  >
                    {CONTACT_TYPES.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </div>

                {/* お問い合わせ内容 */}
                <div>
                  <label className="block text-sm text-text-primary mb-2">
                    お問い合わせ内容
                  </label>
                  <textarea
                    name="message"
                    rows={6}
                    className={`w-full px-4 py-3 border rounded-lg text-base resize-y ${
                      errors.message ? "border-red-500" : "border-gray-200"
                    } focus:border-primary focus:outline-none transition-colors`}
                  />
                  {errors.message && (
                    <p className="mt-1 text-xs text-red-500">{errors.message}</p>
                  )}
                </div>

                {/* 同意チェックボックス */}
                <div className="pt-4">
                  <label className="flex items-center gap-3">
                    <input
                      type="checkbox"
                      name="agree"
                      className={`w-5 h-5 rounded border-gray-300 ${
                        errors.agree ? "ring-2 ring-red-500" : ""
                      }`}
                    />
                    <span className="text-sm text-text-primary">
                      個人情報取扱についてに同意する
                    </span>
                  </label>
                  {errors.agree && (
                    <p className="mt-1 text-xs text-red-500">{errors.agree}</p>
                  )}
                </div>

                {/* 送信ボタン */}
                <div className="pt-6 text-center">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className={`px-16 py-4 rounded-btn text-base font-medium transition-colors ${
                      isSubmitting
                        ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                        : "bg-primary/10 text-primary hover:bg-primary hover:text-white border border-primary/20"
                    }`}
                  >
                    {isSubmitting ? "送信中..." : "aaaaaa"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
