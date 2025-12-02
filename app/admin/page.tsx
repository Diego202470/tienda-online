// app/admin/page.tsx (server component)
import Link from "next/link";
import { supabase } from "@/lib/supabase";

export default async function AdminPage() {
  // Muestra resumen simple
  const { data: productos } = await supabase.from("productos").select("*").limit(6);

  return (
    <div className="mt-6">
      <h1 className="text-3xl font-bold mb-4">Panel administrador</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Link href="/admin/productos" className="p-4 bg-white rounded shadow">
          <h2 className="font-semibold">Gestionar Productos</h2>
          <p className="text-sm text-gray-600">{productos?.length ?? 0} productos</p>
        </Link>

        <Link href="/admin/pedidos" className="p-4 bg-white rounded shadow">
          <h2 className="font-semibold">Pedidos</h2>
        </Link>

        <Link href="/admin/config" className="p-4 bg-white rounded shadow">
          <h2 className="font-semibold">Configuración</h2>
        </Link>
      </div>
    </div>
  );
}
