// app/api/pdf/route.ts
import { NextResponse } from "next/server";
import { PDFDocument, StandardFonts } from "pdf-lib";
import { supabaseAdmin } from "@/lib/supabaseAdmin";

export async function GET(req: Request) {
  try {
    const url = new URL(req.url);
    const pedidoId = url.searchParams.get("pedido_id");
    if (!pedidoId) return NextResponse.json({ ok: false, error: "pedido_id required" }, { status: 400 });

    const { data: pedido } = await supabaseAdmin.from("pedidos").select("*").eq("id", pedidoId).single();
    const { data: items } = await supabaseAdmin.from("pedido_items").select("*").eq("pedido_id", pedidoId);
    const { data: usuario } = await supabaseAdmin.from("usuarios").select("*").eq("id", pedido.usuario_id).maybeSingle();

    const pdfDoc = await PDFDocument.create();
    const page = pdfDoc.addPage([600, 800]);
    const font = await pdfDoc.embedFont(StandardFonts.Helvetica);
    page.drawText(`Factura - Pedido ${pedidoId}`, { x: 50, y: 760, size: 16, font });
    page.drawText(`Cliente: ${usuario?.nombre || usuario?.email || "Cliente"}`, { x: 50, y: 740, size: 12, font });
    page.drawText(`Total: S/ ${pedido.total}`, { x: 50, y: 720, size: 12, font });

    let y = 700;
    for (const it of items || []) {
      page.drawText(`${it.nombre} x${it.cantidad} - S/ ${it.subtotal}`, { x: 50, y, size: 10, font });
      y -= 18;
    }

    const bytes = await pdfDoc.save();
    return new Response(bytes, { headers: { "Content-Type": "application/pdf", "Content-Disposition": `attachment; filename=factura_${pedidoId}.pdf` } });
  } catch (err: any) {
    console.error(err);
    return NextResponse.json({ ok: false, error: err.message }, { status: 500 });
  }
}
