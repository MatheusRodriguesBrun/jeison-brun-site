"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

export function Header() {
  const [open, setOpen] = useState(false);

  const menuItems = [
    { label: "Projeto", href: "#projeto" },
    { label: "Repertório", href: "#repertorio" },
    { label: "Contato", href: "#contato" },
  ];

  return (
    <header className="sticky top-0 z-50 w-full backdrop-blur bg-black/40 border-b border-white/10">
      <div className="max-w-6xl mx-auto flex items-center justify-between px-6 py-3">

        {/* LOGO */}
        <Link href="#projeto" className="flex items-center gap-3">
          <Image
            src="/logo-jeison.png"
            alt="Logo Jeison Brun"
            width={42}
            height={42}
            priority
            className="h-10 w-10 object-contain"
          />
          <div className="hidden sm:flex flex-col leading-tight">
            <span className="text-white font-bold text-sm">Jeison Brun</span>
            <span className="text-xs text-white/60">Voz & Violão</span>
          </div>
        </Link>

        {/* DESKTOP MENU */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
          {menuItems.map(item => (
            <a
              key={item.href}
              href={item.href}
              className="text-white/80 hover:text-white transition"
            >
              {item.label}
            </a>
          ))}

          <Button
            asChild
            className="bg-amber-500 hover:bg-amber-600 text-black font-semibold"
          >
            <a
              href="https://www.instagram.com/brun_jeison/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Instagram
            </a>
          </Button>
        </nav>

        {/* MOBILE MENU */}
        <div className="md:hidden">
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <button className="text-white transition">
                {open ? <X size={26} /> : <Menu size={26} />}
              </button>
            </SheetTrigger>

            <SheetContent
              side="right"
              className="bg-black/40 backdrop-blur-2xl border-l border-white/10 text-white flex flex-col gap-6 pt-20 px-6"
            >
              {menuItems.map(item => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="text-lg font-semibold hover:text-amber-400 transition-colors"
                >
                  {item.label}
                </a>
              ))}

              <a
                href="https://www.instagram.com/brun_jeison/"
                target="_blank"
                className="mt-4 bg-amber-500 hover:bg-amber-600 text-black px-4 py-2 rounded-md font-bold text-center"
              >
                Instagram
              </a>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
