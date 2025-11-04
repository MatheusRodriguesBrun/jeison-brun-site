"use client";

import { Phone } from "lucide-react";

const whatsPhone = "5551984148398";
const whatsMsg = encodeURIComponent(
  "Olá Jeison! Gostaria de contratar o show Voz & Violão para meu bar/evento. Podemos conversar?"
);

export function WhatsCTA() {
  return (
    <a
      href={`https://wa.me/${whatsPhone}?text=${whatsMsg}`}
      className="fixed bottom-5 right-5 z-50 group focus:outline-none"
      aria-label="Fale no WhatsApp"
    >
      <div className="p-4 rounded-full bg-amber-500 shadow-lg group-hover:scale-110 transition-transform duration-200 hover:bg-amber-600">
        <Phone className="w-5 h-5 text-black" />
      </div>
    </a>
  );
}
