// components/ProductCard.tsx
import Link from "next/link";

export default function ProductCard({ product }: any) {
  return (
    <div className="bg-white shadow rounded-lg overflow-hidden">
      <img
        src={product.imagen}
        alt={product.nombre}
        className="h-48 w-full object-cover"
      />

      <div className="p-4">
        <h3 className="text-lg font-semibold">{product.nombre}</h3>
        <p className="text-gray-600 mb-2">S/ {product.precio}</p>

        <Link
          href={`/productos/${product.id}`}
          className="bg-blue-600 text-white px-4 py-2 rounded block text-center"
        >
          Ver detalles
        </Link>
      </div>
    </div>
  );
}
