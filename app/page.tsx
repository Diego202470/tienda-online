// app/page.tsx
import { supabase } from "@/lib/supabase";
import ProductCard from "@/components/ProductCard";

export default async function Home() {
  const { data: productos } = await supabase.from("productos").select("*");

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Productos destacados</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {productos?.map((p: any) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </div>
  );
}
