// app/api/webhook/stripe.ts
import { NextResponse } from "next/server";
import Stripe from "stripe";
import { supabaseAdmin } from "@/lib/supabaseAdmin";

export const config = { api: { bodyParser: false } };

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || "", { apiVersion: "2023-11-15" }); // REEMPLAZA

export async function POST(req: Request) {
  const sig = req.headers.get("stripe-signature") || "";
  const secret = process.env.STRIPE_WEBHOOK_SECRET || ""; // REEMPLAZA: webhook secret

  const buf = Buffer.from(await req.arrayBuffer());
  let event: Stripe.Event;

  try {
    event = stripe.webhooks.constructEvent(buf, sig, secret);
  } catch (err: any) {
    console.error("Webhook signature error", err);
    return NextResponse.json({ ok: false, error: "invalid signature" }, { status: 400 });
  }

  // Handle event types
  if (event.type === "checkout.session.completed") {
    const session = event.data.object as Stripe.Checkout.Session;
    // session.id stored as comprobante_url earlier
    const sessionId = session.id;
    // Find pago by comprobante_url and mark as pagado
    const { data: pagos } = await supabaseAdmin.from("pagos").select("*").eq("comprobante_url", sessionId);
    if (pagos && pagos.length > 0) {
      const pago = pagos[0];
      await supabaseAdmin.from("pagos").update({ estado: "pagado" }).eq("id", pago.id);
      await supabaseAdmin.from("pedidos").update({ estado: "pagado" }).eq("id", pago.pedido_id);
    }
  }

  return NextResponse.json({ received: true });
}
