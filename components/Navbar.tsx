// components/Navbar.tsx
"use client";

import Link from "next/link";
import { useState } from "react";
import clsx from "clsx";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="bg-white shadow sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link href="/" className="text-2xl font-bold text-blue-600">
          TiendaOnline
        </Link>

        <div className="hidden md:flex gap-6">
          <Link href="/productos" className="hover:text-blue-600">Productos</Link>
          <Link href="/carrito" className="hover:text-blue-600">Carrito</Link>
          <Link href="/perfil" className="hover:text-blue-600">Mi Perfil</Link>
          <Link href="/login" className="bg-blue-600 text-white px-4 py-2 rounded">Ingresar</Link>
        </div>

        <button
          className="md:hidden text-2xl"
          onClick={() => setOpen(!open)}
        >
          ☰
        </button>
      </div>

      <div
        className={clsx(
          "md:hidden flex flex-col px-4 pb-4 gap-3",
          open ? "block" : "hidden"
        )}
      >
        <Link href="/productos">Productos</Link>
        <Link href="/carrito">Carrito</Link>
        <Link href="/perfil">Mi Perfil</Link>
        <Link
          href="/login"
          className="bg-blue-600 text-white px-4 py-2 rounded w-max"
        >
          Ingresar
        </Link>
      </div>
    </nav>
  );
}
