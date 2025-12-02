// app/admin/productos/page.tsx
"use client";

import useSWR from "swr";
import Link from "next/link";
import axios from "axios";
import toast, { Toaster } from "react-hot-toast";

const fetcher = (url: string) => fetch(url).then((r) => r.json());

export default function AdminProductosPage() {
  const { data, mutate } = useSWR("/api/productos/list", fetcher);

  async function handleDelete(id: string) {
    if (!confirm("Eliminar producto?")) return;
    const { data } = await axios.post("/api/productos/delete", { id });
    if (data.ok) {
      toast.success("Producto eliminado");
      mutate();
    } else {
      toast.error("Error eliminando");
    }
  }

  return (
    <div className="mt-6">
      <Toaster />
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Productos (Admin)</h1>
        <Link href="/admin/productos/new" className="bg-green-600 text-white px-4 py-2 rounded">+ Nuevo</Link>
      </div>

      <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-4">
        {data?.productos?.map((p: any) => (
          <div key={p.id} className="bg-white p-4 rounded shadow">
            <img src={p.imagen || "/images/placeholder.png"} className="h-40 w-full object-cover rounded" />
            <h3 className="font-semibold mt-2">{p.nombre}</h3>
            <p className="text-sm text-gray-600">S/ {p.precio}</p>

            <div className="mt-3 flex gap-2">
              <Link href={`/admin/productos/edit/${p.id}`} className="px-3 py-1 bg-yellow-500 rounded text-white">Editar</Link>
              <button onClick={() => handleDelete(p.id)} className="px-3 py-1 bg-red-600 rounded text-white">Eliminar</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
