"use client";

import { useCartStore } from "@/lib/store/cart";
import toast from "react-hot-toast";

export default function AddToCartButton({ product }: any) {
  const add = useCartStore((state) => state.add);

  return (
    <button
      onClick={() => {
        add(product);
        toast.success("Agregado al carrito!");
      }}
      className="bg-blue-600 text-white px-4 py-2 rounded w-full"
    >
      Agregar al carrito
    </button>
  );
}
