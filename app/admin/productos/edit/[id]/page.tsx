// app/admin/productos/edit/[id]/page.tsx
"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import { useRouter, useParams } from "next/navigation";
import toast, { Toaster } from "react-hot-toast";

export default function EditProductPage() {
  const router = useRouter();
  // useParams not available in client components for App Router; we can parse from location.
  const path = typeof window !== "undefined" ? window.location.pathname : "";
  const id = path.split("/").pop();

  const [form, setForm] = useState({ nombre: "", descripcion: "", precio: "", stock: "", categoria: "", imagen: "" });
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!id) return;
    axios.get(`/api/productos/get?id=${id}`).then(res => {
      const p = res.data.producto;
      if (p) setForm({ nombre: p.nombre, descripcion: p.descripcion, precio: p.precio, stock: p.stock, categoria: p.categoria, imagen: p.imagen || "" });
    });
  }, [id]);

  async function handleSubmit(e: any) {
    e.preventDefault();
    setLoading(true);
    const body = new FormData();
    body.append("id", id || "");
    body.append("nombre", form.nombre);
    body.append("descripcion", form.descripcion);
    body.append("precio", String(form.precio));
    body.append("stock", String(form.stock));
    body.append("categoria", form.categoria);
    if (file) body.append("imagen", file);

    try {
      const { data } = await axios.post("/api/productos/update", body, { headers: { "Content-Type": "multipart/form-data" } });
      if (data.ok) {
        toast.success("Producto actualizado");
        router.push("/admin/productos");
      } else {
        toast.error("Error al actualizar");
      }
    } catch (err: any) {
      toast.error(err?.message || "Error");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mt-6 max-w-2xl bg-white p-6 rounded shadow">
      <Toaster />
      <h1 className="text-2xl font-bold mb-4">Editar producto</h1>

      <form onSubmit={handleSubmit} className="space-y-4">
        <input value={form.nombre} onChange={(e)=>setForm({...form,nombre:e.target.value})} placeholder="Nombre" className="w-full border p-2 rounded" />
        <textarea value={form.descripcion} onChange={(e)=>setForm({...form,descripcion:e.target.value})} placeholder="Descripción" className="w-full border p-2 rounded" />
        <div className="grid grid-cols-2 gap-2">
          <input value={form.precio} onChange={(e)=>setForm({...form,precio:e.target.value})} placeholder="Precio" className="border p-2 rounded" />
          <input value={form.stock} onChange={(e)=>setForm({...form,stock:e.target.value})} placeholder="Stock" className="border p-2 rounded" />
        </div>
        <input value={form.categoria} onChange={(e)=>setForm({...form,categoria:e.target.value})} placeholder="Categoría" className="w-full border p-2 rounded" />

        <div>Imagen actual: {form.imagen ? <img src={form.imagen} className="h-24" /> : "Sin imagen"}</div>
        <input type="file" onChange={(e)=>setFile(e.target.files?.[0]||null)} />

        <button disabled={loading} className="bg-blue-600 text-white px-4 py-2 rounded">
          {loading ? "Guardando..." : "Guardar cambios"}
        </button>
      </form>
    </div>
  );
}
