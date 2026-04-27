import { useNavigate } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";

export default function About() {
  const navigate = useNavigate();
  const { t } = useLanguage();
  const a = t.about;

  return (
    <div className="max-w-2xl mx-auto px-6 py-10 flex flex-col gap-8">

      <div className="text-center">
        <h1 className="text-4xl font-bold mb-3">{a.heroTitle}</h1>
        <p className="text-lg">{a.heroSubtitle}</p>
        <p className="mt-4 text-base">{a.heroDesc}</p>
      </div>

      <div>
        <h2 className="text-2xl font-bold mb-4 text-center">{a.citiesTitle}</h2>
        <div className="flex flex-col gap-4">
          {[a.fukuoka, a.osaka, a.tokyo].map((city) => (
            <div key={city.name} className="bg-white rounded-xl shadow-md p-5">
              <p className="text-xl font-semibold mb-1">{city.name}</p>
              <p>{city.desc}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-md p-6">
        <h2 className="text-2xl font-bold mb-4 text-center">{a.whyTitle}</h2>
        <ul className="flex flex-col gap-2 text-base">
          <li className="whitespace-nowrap">✅ {a.why1}</li>
          <li className="whitespace-nowrap">✅ {a.why2}</li>
          <li className="whitespace-nowrap">✅ {a.why3}</li>
        </ul>
      </div>

      <blockquote className="text-center italic text-lg border-l-4 border-amber-400 pl-4">
        {a.quote}
      </blockquote>

      <div className="text-center">
        <button
          onClick={() => navigate("/products")}
          className="px-8 py-3 bg-teal-500 text-white font-semibold rounded-xl hover:bg-teal-700 transition text-lg"
        >
          {a.cta}
        </button>
      </div>

    </div>
  );
}
