// app/api/stripe/route.ts
import { NextResponse } from "next/server";
import Stripe from "stripe";
import { supabaseAdmin } from "@/lib/supabaseAdmin";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || "", { apiVersion: "2023-11-15" }); // REEMPLAZA STRIPE_SECRET_KEY

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { cart, customer_email } = body;

    if (!cart || cart.length === 0) return NextResponse.json({ ok: false, error: "Carrito vacío" }, { status: 400 });

    const line_items = cart.map((it: any) => ({
      price_data: {
        currency: "pen",
        product_data: { name: it.nombre },
        unit_amount: Math.round(Number(it.precio) * 100),
      },
      quantity: it.cantidad || 1,
    }));

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      line_items,
      mode: "payment",
      success_url: `${process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"}/?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"}/carrito`,
    });

    // Crear pedido en DB en estado 'pendiente' con items - opcional: usar supabaseAdmin
    const total = cart.reduce((s: number, i: any) => s + i.precio * (i.cantidad || 1), 0);
    const { data: pedido, error: pedErr } = await supabaseAdmin.from("pedidos").insert([{ total, estado: "pendiente", metodo_pago: "stripe" }]).select().single();

    if (pedErr) console.error("pedido create err", pedErr);

    // Guardar pago con referencia del session.id
    if (pedido) {
      await supabaseAdmin.from("pagos").insert([{ pedido_id: pedido.id, metodo: "stripe", monto: total, estado: "pendiente", comprobante_url: session.id }]);
      // insert items
      for (const it of cart) {
        await supabaseAdmin.from("pedido_items").insert([{ pedido_id: pedido.id, producto_id: it.id || null, nombre: it.nombre, precio: it.precio, cantidad: it.cantidad || 1, subtotal: it.precio * (it.cantidad || 1) }]);
        // decrement stock (best-effort)
        await supabaseAdmin.rpc("decrementar_stock", { p_prod_id: it.id, p_cant: it.cantidad || 1 }).catch(()=>{});
      }
    }

    return NextResponse.json({ ok: true, url: session.url });
  } catch (err: any) {
    console.error(err);
    return NextResponse.json({ ok: false, error: err.message }, { status: 500 });
  }
}
