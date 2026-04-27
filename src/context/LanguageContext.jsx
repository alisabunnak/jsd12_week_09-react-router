import { createContext, useContext, useState } from "react";

const translations = {
  en: {
    nav: { home: "Home", about: "About", products: "Products" },
    home: {
      title: "Welcome to Our Store",
      goToProducts: "Go to Products",
      goToAbout: "Go to About",
    },
    about: {
      heroTitle: "Discover Japan's Finest Gifts",
      heroSubtitle: "— Straight to Your Door",
      heroDesc: "Looking for authentic Japanese souvenirs without the flight? We've got you covered. Our website curates the best gifts and treats from three of Japan's most iconic cities — Fukuoka, Osaka, and Tokyo — delivering a true taste of Japan wherever you are.",
      citiesTitle: "Three Cities, Three Flavors",
      fukuoka: { name: "🍜 Fukuoka", desc: "Hidden gem of Kyushu island, famous for its unique local snacks, premium seaweed, and Hakata-style sweets you simply can't find anywhere else." },
      osaka:   { name: "🦀 Osaka",   desc: "Japan's food capital. From takoyaki kits to signature sauces and limited-edition snacks, Osaka's gifts are bold, flavorful, and unforgettable." },
      tokyo:   { name: "🗼 Tokyo",   desc: "Where tradition meets trend. Exclusive matcha sweets, stylish souvenirs, and beauty products that define modern Japan." },
      whyTitle: "Why Choose Us?",
      why1: "100% Authentic — Sourced directly from Japan",
      why2: "Carefully Packaged — Japanese-style presentation, delivered to your door",
      why3: "Perfect for Any Occasion — Gifts, celebrations, or a treat for yourself",
      quote: '"The best souvenirs carry the feeling of a place — we bring that feeling to you."',
      cta: "🛒 Shop now and bring Japan home today",
    },
    products: { addToCart: "Add to Cart", viewDetails: "View Details" },
    productDetail: {
      notFound: "Product not found.",
      productId: "Product ID",
      addToCart: "Add to Cart",
      back: "Back to Products",
    },
    cart: {
      title: "Shopping Cart", empty: "Your cart is empty",
      back: "Back", paid: "Paid", total: "Total",
      remove: "Remove", goHome: "Go to Home",
    },
  },
  ja: {
    nav: { home: "ホーム", about: "概要", products: "商品" },
    home: {
      title: "ようこそ当サイトへ",
      goToProducts: "商品を見る",
      goToAbout: "概要へ",
    },
    about: {
      heroTitle: "日本最高のギフトを発見",
      heroSubtitle: "— あなたのドアまで直送",
      heroDesc: "フライトなしで本物の日本のお土産をお探しですか？私たちにお任せください。福岡・大阪・東京という日本を代表する3都市から最高のギフトをセレクトし、本物の日本の味をお届けします。",
      citiesTitle: "3都市、3つの味",
      fukuoka: { name: "🍜 福岡", desc: "九州の隠れた名所。独自のご当地スナック、上質な海苔、博多スタイルのお菓子など、他では手に入らないものが揃っています。" },
      osaka:   { name: "🦀 大阪", desc: "日本の食の都。たこ焼きキットから特製ソース、限定スナックまで、大阪のギフトは大胆で風味豊か、忘れられない味わいです。" },
      tokyo:   { name: "🗼 東京", desc: "伝統とトレンドが交わる場所。限定抹茶スイーツ、スタイリッシュなお土産、現代日本を象徴するビューティー商品が揃います。" },
      whyTitle: "選ばれる理由",
      why1: "100%本物 — 日本から直接仕入れ",
      why2: "丁寧な梱包 — 日本スタイルのプレゼンテーションでお届け",
      why3: "どんな場面にも最適 — ギフト・お祝い・自分へのご褒美に",
      quote: "「最高のお土産はその場所の気持ちを運ぶ — その気持ちをあなたのもとへ」",
      cta: "🛒 今すぐショップして日本をお届け",
    },
    products: { addToCart: "カートに追加", viewDetails: "詳細を見る" },
    productDetail: {
      notFound: "商品が見つかりません。",
      productId: "商品ID",
      addToCart: "カートに追加",
      back: "商品一覧に戻る",
    },
    cart: {
      title: "ショッピングカート", empty: "カートは空です",
      back: "戻る", paid: "支払う", total: "合計",
      remove: "削除", goHome: "ホームへ",
    },
  },
};

const LanguageContext = createContext();

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState("en");
  const toggle = () => setLang((prev) => (prev === "en" ? "ja" : "en"));
  return (
    <LanguageContext.Provider value={{ lang, toggle, t: translations[lang] }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
