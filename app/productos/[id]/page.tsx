import { supabase } from "@/lib/supabase";
import { formatPrice } from "@/lib/utils/format";
import AddToCartButton from "@/components/AddToCartButton";

export default async function ProductoDetalle({ params }: any) {
  const { data: producto } = await supabase
    .from("productos")
    .select("*")
    .eq("id", params.id)
    .single();

  if (!producto) return <p>Producto no encontrado.</p>;

  return (
    <div className="bg-white shadow p-6 rounded-lg">
      <img
        src={producto.imagen}
        alt={producto.nombre}
        className="w-full h-64 object-cover rounded"
      />

      <h1 className="text-3xl font-bold mt-4">{producto.nombre}</h1>

      <p className="text-xl text-gray-700 mt-2">
        {formatPrice(producto.precio)}
      </p>

      <p className="mt-4">{producto.descripcion}</p>

      <div className="mt-6">
        <AddToCartButton product={producto} />
      </div>
    </div>
  );
}
