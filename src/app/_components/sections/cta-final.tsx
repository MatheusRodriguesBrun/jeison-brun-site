"use client";

import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

export function CtaFinal() {
  const whatsPhone = "5551984148398";
  const whatsMsg = encodeURIComponent(
    "Olá Jeison! Gostaria de contratar o show Voz & Violão para meu bar/evento. Podemos conversar?"
  );

  return (
    <section
      id="contato"
      className="py-24 bg-[#0B0F1A] text-center px-4"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="max-w-3xl mx-auto"
      >
        <h2 className="text-3xl md:text-4xl font-extrabold text-white">
          Leve o Voz & Violão do Jeison para seu evento
        </h2>

        <p className="text-white/75 mt-4 text-lg">
          Clique abaixo e fale direto com o Jeison no WhatsApp para checar datas e valores.
        </p>

        <Button
          asChild
          size="lg"
          className="mt-8 bg-amber-500 hover:bg-amber-600 text-black font-semibold px-10 py-6 text-lg"
        >
          <a
            href={`https://wa.me/${whatsPhone}?text=${whatsMsg}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            Falar no WhatsApp
          </a>
        </Button>
      </motion.div>
    </section>
  );
}
