// app/api/productos/create/route.ts
import { supabaseAdmin } from "@/lib/supabaseAdmin";
import { NextResponse } from "next/server";

export const config = { api: { bodyParser: false } };

export async function POST(req: Request) {
  try {
    const form = await req.formData();
    const nombre = String(form.get("nombre") || "");
    const descripcion = String(form.get("descripcion") || "");
    const precio = Number(form.get("precio") || 0);
    const stock = Number(form.get("stock") || 0);
    const categoria = String(form.get("categoria") || "");
    const imagenFile = form.get("imagen") as File | null;

    let imagenUrl = "";

    if (imagenFile && imagenFile.name) {
      const fileBuffer = Buffer.from(await imagenFile.arrayBuffer());
      const filename = `${Date.now()}_${imagenFile.name}`;
      const { data, error: upErr } = await supabaseAdmin.storage.from("product-images").upload(filename, fileBuffer, { upsert: false, contentType: imagenFile.type });
      if (upErr) {
        console.error(upErr);
      } else {
        const { publicURL } = supabaseAdmin.storage.from("product-images").getPublicUrl(filename);
        imagenUrl = publicURL || "";
      }
    }

    const { data, error } = await supabaseAdmin.from("productos").insert([{ nombre, descripcion, precio, stock, categoria, imagen: imagenUrl }]).select().single();

    if (error) return NextResponse.json({ ok: false, error: error.message }, { status: 500 });
    return NextResponse.json({ ok: true, producto: data });
  } catch (err: any) {
    console.error(err);
    return NextResponse.json({ ok: false, error: err.message }, { status: 500 });
  }
}
