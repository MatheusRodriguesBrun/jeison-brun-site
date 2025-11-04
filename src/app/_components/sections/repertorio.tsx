import { Music } from "lucide-react";

export function Repertorio() {
  return (
    <section id="repertorio" className="py-20 bg-white/5 border-y border-white/10">
      <div className="max-w-6xl mx-auto px-4">

        {/* TÍTULO */}
        <h2 className="text-3xl md:text-4xl font-bold mb-10 text-center md:text-left">
          Repertório
        </h2>

        {/* GRID */}
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6 text-white/85">

          {/* Coluna 1 */}
          <ul className="space-y-3">
            {["Legião Urbana", "Engenheiros do Hawaii", "Paralamas do Sucesso", "Capital Inicial"].map((item) => (
              <li key={item} className="flex items-center gap-3 hover:text-amber-300 transition">
                <Music className="w-4 h-4 text-amber-400 opacity-70" />
                {item}
              </li>
            ))}
          </ul>

          {/* Coluna 2 */}
          <ul className="space-y-3">
            {["Coldplay", "U2", "Foo Fighters", "The Killers"].map((item) => (
              <li key={item} className="flex items-center gap-3 hover:text-amber-300 transition">
                <Music className="w-4 h-4 text-amber-400 opacity-70" />
                {item}
              </li>
            ))}
          </ul>

          {/* Coluna 3 */}
          <ul className="space-y-3">
            {["John Mayer", "Ed Sheeran", "Oasis", "e muito mais…"].map((item) => (
              <li key={item} className="flex items-center gap-3 hover:text-amber-300 transition">
                <Music className="w-4 h-4 text-amber-400 opacity-70" />
                {item}
              </li>
            ))}
          </ul>

        </div>
      </div>
    </section>
  );
}
