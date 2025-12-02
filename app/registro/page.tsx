"use client";

import { useForm } from "react-hook-form";
import { supabase } from "@/lib/supabase";
import { useRouter } from "next/navigation";
import toast, { Toaster } from "react-hot-toast";
import { useState } from "react";

export default function RegistroPage() {
  const { register, handleSubmit } = useForm();
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const onSubmit = async (data: any) => {
    setLoading(true);

    const { error } = await supabase.auth.signUp({
      email: data.email,
      password: data.password,
    });

    if (error) {
      toast.error(error.message);
      setLoading(false);
      return;
    }

    toast.success("Cuenta creada. Revisa tu correo.");
    router.push("/login");
  };

  return (
    <div className="max-w-md mx-auto mt-10 bg-white p-6 shadow rounded-lg">
      <Toaster />
      <h1 className="text-2xl font-bold mb-4">Crear cuenta</h1>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <input
          type="email"
          {...register("email")}
          placeholder="Correo"
          className="w-full border p-3 rounded"
        />

        <input
          type="password"
          {...register("password")}
          placeholder="Contraseña"
          className="w-full border p-3 rounded"
        />

        <button
          className="w-full bg-green-600 text-white py-3 rounded"
          disabled={loading}
        >
          {loading ? "Creando..." : "Registrarse"}
        </button>
      </form>

      <p className="text-center mt-3 text-sm">
        ¿Ya tienes cuenta?
        <a href="/login" className="text-blue-600 ml-1">Inicia sesión</a>
      </p>
    </div>
  );
}
