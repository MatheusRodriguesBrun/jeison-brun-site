import { Header } from "./_components/header";
import { Hero } from "./_components/sections/hero";
import { WhatsCTA } from "./_components/ui/whatsCTA";
import { Sobre } from "./_components/sections/sobre";
import { Repertorio } from "./_components/sections/repertorio";
import { CtaFinal } from "./_components/sections/cta-final";
import { Footer } from "./_components/footer";

export default function Page() {
  return (
    <main className="min-h-screen bg-[#0B0F1A] text-white">
      <Header />
      <Hero />
      <Sobre />
      <Repertorio />
      <CtaFinal />
      <Footer />
      <WhatsCTA />

    </main>
  );
}
