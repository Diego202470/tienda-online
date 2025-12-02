"use client";

import { useForm } from "react-hook-form";
import { supabase } from "@/lib/supabase";
import { useRouter } from "next/navigation";
import { useState } from "react";
import toast, { Toaster } from "react-hot-toast";

export default function LoginPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const { register, handleSubmit } = useForm();

  const onSubmit = async (data: any) => {
    setLoading(true);

    const { error } = await supabase.auth.signInWithPassword({
      email: data.email,
      password: data.password,
    });

    if (error) {
      toast.error("Credenciales incorrectas");
      setLoading(false);
      return;
    }

    toast.success("Bienvenido 👌");
    router.push("/");
  };

  return (
    <div className="max-w-md mx-auto mt-10 bg-white shadow p-6 rounded-lg">
      <Toaster />
      <h1 className="text-2xl font-bold mb-4">Iniciar sesión</h1>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <input
          type="email"
          placeholder="Correo"
          {...register("email")}
          className="w-full border p-3 rounded"
        />

        <input
          type="password"
          placeholder="Contraseña"
          {...register("password")}
          className="w-full border p-3 rounded"
        />

        <button
          className="w-full bg-blue-600 text-white py-3 rounded mt-4"
          disabled={loading}
        >
          {loading ? "Ingresando..." : "Entrar"}
        </button>
      </form>

      <p className="text-center mt-3 text-sm">
        ¿No tienes cuenta?
        <a href="/registro" className="text-blue-600 ml-1">Registrarse</a>
      </p>
    </div>
  );
}
