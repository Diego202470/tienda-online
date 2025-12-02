"use client";

import { supabase } from "@/lib/supabase";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import toast, { Toaster } from "react-hot-toast";

export default function PerfilPage() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => {
      if (!data.user) router.push("/login");
      else setUser(data.user);
    });
  }, []);

  const logout = async () => {
    await supabase.auth.signOut();
    toast.success("Sesión cerrada");
    router.push("/");
  };

  if (!user) return <p className="p-6">Cargando...</p>;

  return (
    <div className="max-w-lg mx-auto bg-white p-6 mt-6 rounded shadow">
      <Toaster />

      <h1 className="text-3xl font-bold mb-4">Mi perfil</h1>

      <p className="text-lg">
        <strong>Correo:</strong> {user.email}
      </p>

      <button
        onClick={logout}
        className="mt-6 bg-red-600 text-white px-4 py-2 rounded"
      >
        Cerrar sesión
      </button>
    </div>
  );
}
