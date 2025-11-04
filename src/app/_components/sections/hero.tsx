"use client";

import { Button } from "@/components/ui/button";
import { Instagram, CalendarClock, MapPin } from "lucide-react";
import Image from "next/image";

export function Hero() {
  const whatsPhone = "5551984148398";
  const instaUrl = "https://www.instagram.com/brun_jeison/";
  const whatsMsg = encodeURIComponent(
    "Olá Jeison! Gostaria de contratar o show Voz & Violão para meu bar/evento. Podemos conversar?"
  );

  return (
    <section
      id="projeto"
      className="relative w-full safe-mobile-h md:h-[85vh] flex items-center justify-start overflow-hidden"
      aria-label="Herói"
    >

      {/* BACKGROUND MOBILE */}
      <div className="absolute inset-0 z-0 md:hidden">
        <Image
          src="/hero.png"
          alt="Jeison Brun — Voz & Violão"
          fill
          priority
          className="object-cover object-[center_top]"
        />
        <div className="absolute inset-0 bg-black/40" />
      </div>

      {/* BACKGROUND DESKTOP */}
      <div className="absolute inset-0 z-0 hidden md:block">
        <Image
          src="/hero.png"
          alt="Jeison Brun — Voz & Violão"
          fill
          priority
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/45 to-transparent" />
      </div>

      {/* Conteúdo */}
      <div className="relative z-10 max-w-6xl px-6 md:px-20 py-28">
        <p className="tracking-widest text-amber-400/90 text-xs mb-3 uppercase">
          Pop Rock Acústico
        </p>

        <h1 className="text-5xl md:text-6xl font-extrabold leading-tight text-white drop-shadow-md">
          JEISON BRUN
        </h1>

        <p className="text-white/85 mt-4 text-lg max-w-xl drop-shadow-sm">
          O melhor do Pop Rock Acústico ao vivo, com versões marcantes de clássicos
          nacionais e internacionais.
        </p>

        {/* CTAs */}
        <div className="mt-7 flex items-center gap-4">
          <Button
            asChild
            size="lg"
            className="bg-amber-500 hover:bg-amber-600 text-black font-bold px-7 py-6"
          >
            <a href={`https://wa.me/${whatsPhone}?text=${whatsMsg}`}>
              Reservar data
            </a>
          </Button>

          <Button
            asChild
            variant="outline"
            size="lg"
            className="border-white/50 text-black font-semibold hover:bg-white/10 px-7 py-6"
          >
            <a href={instaUrl} target="_blank" rel="noopener noreferrer">
              Ver Instagram
            </a>
          </Button>
        </div>

        {/* Infos */}
        <div className="mt-6 flex items-center gap-6 text-sm text-white/75">
          <div className="flex items-center gap-2">
            <CalendarClock className="w-4 h-4" /> Verifique a Agenda
          </div>
          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4" /> Porto Alegre e região
          </div>
        </div>
      </div>
    </section>
  );
}
