"use client";

import { useCartStore } from "@/lib/store/cart";
import { formatPrice } from "@/lib/utils/format";
import toast, { Toaster } from "react-hot-toast";

export default function CarritoPage() {
  const cart = useCartStore((state: any) => state.cart);
  const remove = useCartStore((state: any) => state.remove);
  const clear = useCartStore((state: any) => state.clear);

  const total = cart.reduce(
    (sum: number, item: any) => sum + item.precio * item.cantidad,
    0
  );

  return (
    <div className="max-w-3xl mx-auto p-4 bg-white shadow rounded-lg mt-6">
      <Toaster />
      <h1 className="text-3xl font-bold mb-4">Tu carrito</h1>

      {cart.length === 0 ? (
        <p className="text-gray-600 text-lg">El carrito está vacío.</p>
      ) : (
        <>
          <ul className="space-y-4">
            {cart.map((item: any) => (
              <li
                key={item.id}
                className="border p-4 rounded flex items-center justify-between"
              >
                <div>
                  <h2 className="text-xl font-semibold">{item.nombre}</h2>
                  <p>{formatPrice(item.precio)}</p>
                </div>

                <button
                  className="bg-red-600 text-white px-3 py-1 rounded"
                  onClick={() => {
                    remove(item.id);
                    toast.success("Producto eliminado");
                  }}
                >
                  Quitar
                </button>
              </li>
            ))}
          </ul>

          <div className="mt-6 border-t pt-4">
            <h2 className="text-2xl font-bold">
              Total: {formatPrice(total)}
            </h2>

            <div className="mt-4 space-x-2">
              <button
                className="bg-yellow-600 text-white px-4 py-2 rounded"
                onClick={() => {
                  clear();
                  toast.success("Carrito vacío");
                }}
              >
                Vaciar carrito
              </button>

              <a
                href="/pedido"
                className="bg-green-600 text-white px-4 py-2 rounded"
              >
                Continuar con el pago
              </a>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
