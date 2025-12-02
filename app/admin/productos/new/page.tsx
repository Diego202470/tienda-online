// app/admin/productos/new/page.tsx
"use client";

import { useState } from "react";
import axios from "axios";
import toast, { Toaster } from "react-hot-toast";

export default function NewProductPage() {
  const [form, setForm] = useState({ nombre: "", descripcion: "", precio: "", stock: "", categoria: "" });
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: any) {
    e.preventDefault();
    setLoading(true);

    const body = new FormData();
    body.append("nombre", form.nombre);
    body.append("descripcion", form.descripcion);
    body.append("precio", form.precio);
    body.append("stock", form.stock);
    body.append("categoria", form.categoria);
    if (file) body.append("imagen", file);

    try {
      const { data } = await axios.post("/api/productos/create", body, { headers: { "Content-Type": "multipart/form-data" } });
      if (data.ok) {
        toast.success("Producto creado");
        setForm({ nombre: "", descripcion: "", precio: "", stock: "", categoria: "" });
        setFile(null);
      } else {
        toast.error("Error creando");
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
      <h1 className="text-2xl font-bold mb-4">Crear producto</h1>

      <form onSubmit={handleSubmit} className="space-y-4">
        <input value={form.nombre} onChange={(e)=>setForm({...form,nombre:e.target.value})} placeholder="Nombre" className="w-full border p-2 rounded" />
        <textarea value={form.descripcion} onChange={(e)=>setForm({...form,descripcion:e.target.value})} placeholder="Descripción" className="w-full border p-2 rounded" />
        <div className="grid grid-cols-2 gap-2">
          <input value={form.precio} onChange={(e)=>setForm({...form,precio:e.target.value})} placeholder="Precio" className="border p-2 rounded" />
          <input value={form.stock} onChange={(e)=>setForm({...form,stock:e.target.value})} placeholder="Stock" className="border p-2 rounded" />
        </div>
        <input value={form.categoria} onChange={(e)=>setForm({...form,categoria:e.target.value})} placeholder="Categoría" className="w-full border p-2 rounded" />

        <input type="file" onChange={(e)=>setFile(e.target.files?.[0]||null)} />

        <button disabled={loading} className="bg-blue-600 text-white px-4 py-2 rounded">
          {loading ? "Guardando..." : "Guardar producto"}
        </button>
      </form>
    </div>
  );
}
