// app/api/yape/route.ts
import { NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabaseAdmin";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { total, user_id } = body;

    // crear pedido en BD con estado 'pendiente' y crear pago estado 'en_validacion'
    const { data: pedido, error: pedErr } = await supabaseAdmin.from("pedidos").insert([{ usuario_id: user_id || null, total, estado: "pendiente", metodo_pago: "yape" }]).select().single();
    if (pedErr) return NextResponse.json({ ok: false, error: pedErr.message }, { status: 500 });

    const { data: pago, error: payErr } = await supabaseAdmin.from("pagos").insert([{ pedido_id: pedido.id, metodo: "yape", monto: total, estado: "en_validacion" }]).select().single();
    if (payErr) console.error(payErr);

    // QR image URL stored in env or public folder
    const qrUrl = process.env.NEXT_PUBLIC_YAPE_QR_URL || "/yape-qr.png"; // REEMPLAZA: subir tu QR real a public o bucket

    return NextResponse.json({ ok: true, pedido, pago, qrUrl });
  } catch (err: any) {
    console.error(err);
    return NextResponse.json({ ok: false, error: err.message }, { status: 500 });
  }
}
