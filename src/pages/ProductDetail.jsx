import { useParams, useNavigate } from "react-router-dom";
import products from "../mock-data/products";
import { useCart } from "../context/CartContext";
import { useLanguage } from "../context/LanguageContext";

export default function ProductDetail() {
  const { productId } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { t, lang } = useLanguage();
  const pd = t.productDetail;

  const product = products.find((p) => p.id === productId);

  if (!product) {
    return <div className="p-6">{pd.notFound}</div>;
  }

  return (
    <div className="p-6 bg-white rounded-md shadow-md max-w-lg">
      <h1 className="text-3xl font-bold mb-3">{lang === "ja" ? product.name_ja : product.name}</h1>
      <p className="text-gray-700 mb-4">{lang === "ja" ? product.description_ja : product.description}</p>
      <p className="text-teal-600 font-bold text-2xl mb-6">
        ${product.price.toFixed(2)}
      </p>
      <p className="text-gray-400 text-sm mb-6">{pd.productId}: {product.id}</p>
      <div className="flex gap-3">
        <button
          onClick={() => navigate("/products")}
          className="bg-amber-200 text-amber-900 font-semibold px-5 py-2 rounded-md hover:bg-amber-300 transition"
        >
          {pd.back}
        </button>
        <button
          onClick={() => addToCart(product)}
          className="bg-amber-500 text-white font-semibold px-5 py-2 rounded-md hover:bg-amber-700 transition"
        >
          {pd.addToCart}
        </button>
      </div>
    </div>
  );
}
