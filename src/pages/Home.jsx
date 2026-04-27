import { useNavigate } from "react-router-dom";
import SakuraScene from "../components/SakuraScene";
import { useLanguage } from "../context/LanguageContext";

export default function Home() {
  const navigate = useNavigate();
  const { t } = useLanguage();

  return (
    <div className="flex flex-col items-center text-center">
      <SakuraScene />
      <h1 className="text-3xl font-bold mb-4 mt-10">{t.home.title}</h1>
      <div
        className="flex flex-col items-center gap-2"
        style={{ marginTop: "calc(50vh + 170px)" }}
      >
        <button
          className="px-4 py-2 bg-amber-800 text-white rounded-md hover:bg-purple-300"
          onClick={() => navigate("/products")}
        >
          {t.home.goToProducts}
        </button>
        <button
          className="px-4 py-2 bg-amber-800 text-white rounded-md hover:bg-purple-300"
          onClick={() => navigate("/about")}
        >
          {t.home.goToAbout}
        </button>
      </div>
    </div>
  );
}
