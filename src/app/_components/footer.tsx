import { Instagram, MapPin } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#0B0F1A]">
      <div className="max-w-6xl mx-auto px-4 py-6 text-sm text-white/60 flex flex-col md:flex-row items-center justify-between gap-3">
        
        {/* Texto e Localização */}
        <div className="flex items-center gap-2">
          © {new Date().getFullYear()} Jeison Brun
          <span className="hidden md:inline">—</span>
          <span className="flex items-center gap-1">
            <MapPin className="w-4 h-4" />
            Porto Alegre • RS
          </span>
        </div>

        {/* Redes Sociais */}
        <div className="flex items-center gap-4">
          <a
            href="https://www.instagram.com/brun_jeison/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            className="text-white/70 hover:text-amber-400 transition"
          >
            <Instagram className="w-5 h-5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
