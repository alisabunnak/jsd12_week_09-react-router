import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useLanguage } from "../context/LanguageContext";

export default function Cart() {
  const {
    cart,
    addToCart,
    decreaseQuantity,
    removeFromCart,
    totalItems,
    clearCart,
  } = useCart();
  const navigate = useNavigate();
  const { t } = useLanguage();
  const c = t.cart;

  if (cart.length === 0) {
    return (
      <div className="p-6 text-center flex flex-col items-center gap-4">
        <p className="text-xl">{c.empty}</p>
        <button
          onClick={() => navigate("/")}
          className="bg-amber-200 text-amber-900 font-semibold px-6 py-2 rounded-md hover:bg-amber-300 transition"
        >
          {c.goHome}
        </button>
      </div>
    );
  }

  const totalPrice = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );

  return (
    <div className="p-6 max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">{c.title} ({totalItems})</h1>
      <div className="flex flex-col gap-4">
        {cart.map((item) => (
          <div
            key={item.id}
            className="flex items-center justify-between bg-white rounded-md shadow-md p-4"
          >
            <div>
              <h2 className="text-xl font-semibold">{item.name}</h2>
              <p className="text-sm">
                ${item.price.toFixed(2)} x {item.quantity}
              </p>
            </div>
            <div className="flex items-center gap-4">
              <p className="font-bold">
                ${(item.price * item.quantity).toFixed(2)}
              </p>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => decreaseQuantity(item.id)}
                  className="bg-amber-200 text-amber-900 w-8 h-8 rounded-full hover:bg-amber-300 transition font-bold"
                >
                  −
                </button>
                <span className="w-6 text-center font-semibold">
                  {item.quantity}
                </span>
                <button
                  onClick={() => addToCart(item)}
                  className="bg-amber-200 text-amber-900 w-8 h-8 rounded-full hover:bg-amber-300 transition font-bold"
                >
                  +
                </button>
              </div>
              <button
                onClick={() => removeFromCart(item.id)}
                className="bg-red-400 text-white px-3 py-1 rounded-md hover:bg-red-600 transition"
              >
                {c.remove}
              </button>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-6 text-right text-2xl font-bold">
        {c.total}: ${totalPrice.toFixed(2)}
      </div>
      <div className="mt-6 flex justify-between">
        <button
          onClick={() => navigate(-1)}
          className="bg-amber-200 text-amber-900 font-semibold px-6 py-2 rounded-md hover:bg-amber-300 transition"
        >
          {c.back}
        </button>
        <button
          onClick={() => { clearCart(); alert("Payment successful!"); navigate("/"); }}
          className="bg-teal-500 text-white font-semibold px-6 py-2 rounded-md hover:bg-teal-700 transition"
        >
          {c.paid}
        </button>
      </div>
    </div>
  );
}
