import { Link, Outlet } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useLanguage } from "../context/LanguageContext";
import SakuraPetals from "./SakuraPetals";

export default function Layout() {
  const { totalItems } = useCart();
  const { lang, toggle, t } = useLanguage();

  return (
    <div className="text-amber-900">
      <div className="bg-amber-200 flex px-4 py-2 items-center">
        <div className="flex gap-4 mr-auto items-end">
          <h1 className="text-blue-800 text-3xl font-bold">BENTO</h1>
          <Link className="text-amber-900 font-semibold" to="/">{t.nav.home}</Link>
          <Link className="text-amber-900 font-semibold" to="/about">{t.nav.about}</Link>
          <Link className="text-amber-900 font-semibold" to="/products">{t.nav.products}</Link>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={toggle}
            className="px-3 py-1 rounded-full border-2 border-amber-700 text-amber-900 font-semibold text-sm hover:bg-amber-300 transition"
          >
            {lang === "en" ? "🇯🇵 日本語" : "🇬🇧 English"}
          </button>
          <Link to="/cart" className="relative text-amber-900 font-semibold text-3xl">
            🛒
            {totalItems > 0 && (
              <span className="absolute -top-2 -right-3 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                {totalItems}
              </span>
            )}
          </Link>
        </div>
      </div>
      <SakuraPetals />
      <Outlet />
    </div>
  );
}
