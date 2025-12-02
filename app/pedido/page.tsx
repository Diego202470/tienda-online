"use client";

import { useCartStore } from "@/lib/store/cart";
import { formatPrice } from "@/lib/utils/format";
import toast, { Toaster } from "react-hot-toast";
import axios from "axios";

export default function PedidoPage() {
  const cart = useCartStore((state: any) => state.cart);
  const clear = useCartStore((state: any) => state.clear);

  const total = cart.reduce(
    (sum: number, item: any) => sum + item.precio * item.cantidad,
    0
  );

  const pagarStripe = async () => {
    const { data } = await axios.post("/api/stripe", { cart });

    if (data.url) {
      window.location.href = data.url;
    }
  };

  const pagarYape = async () => {
    const { data } = await axios.post("/api/yape", { total });
    toast.success("Código Yape generado!");
    console.log(data);
  };

  if (cart.length === 0)
    return <p className="p-6">Tu carrito está vacío.</p>;

  return (
    <div className="max-w-lg mx-auto bg-white p-6 mt-6 rounded shadow">
      <Toaster />

      <h1 className="text-3xl font-bold mb-4">Finalizar pedido</h1>

      <h2 className="text-xl mb-4">
        Total a pagar: {formatPrice(total)}
      </h2>

      <button
        onClick={pagarStripe}
        className="w-full bg-blue-600 text-white py-3 rounded mb-2"
      >
        Pagar con Tarjeta (Stripe)
      </button>

      <button
        onClick={pagarYape}
        className="w-full bg-purple-600 text-white py-3 rounded"
      >
        Pagar con Yape
      </button>

      <button
        onClick={clear}
        className="w-full bg-red-600 text-white py-2 rounded mt-4"
      >
        Cancelar y vaciar carrito
      </button>
    </div>
  );
}
