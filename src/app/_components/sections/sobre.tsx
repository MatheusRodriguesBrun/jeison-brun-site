import { Card, CardContent } from "@/components/ui/card";
import { Briefcase, UtensilsCrossed, Music2 } from "lucide-react";

export function Sobre() {
  return (
    <section className="py-16 md:py-20" id="sobre">
      <div className="max-w-6xl mx-auto px-4 text-center md:text-left">
        
        <h2 className="text-3xl md:text-4xl font-bold mb-10">
          Sobre o Artista
        </h2>

        {/* Cards de Autoridade */}
        <div className="grid md:grid-cols-3 gap-6 items-stretch">
          <Card className="bg-white/5 border-white/10">
            <CardContent className="p-6 flex flex-col items-center text-white/80">
              <Music2 className="w-8 h-8 text-amber-400 mb-4" />
              <p className="text-4xl font-extrabold">20+</p>
              <p>anos de palco</p>
            </CardContent>
          </Card>

          <Card className="bg-white/5 border-white/10">
            <CardContent className="p-6 flex flex-col items-center text-white/80">
              <Briefcase className="w-8 h-8 text-amber-400 mb-4" />
              <p className="text-xl font-semibold text-center">
                Eventos corporativos
              </p>
              <p className="text-sm text-white/60 text-center mt-1">
                Presença profissional e repertório versátil
              </p>
            </CardContent>
          </Card>

          <Card className="bg-white/5 border-white/10">
            <CardContent className="p-6 flex flex-col items-center text-white/80">
              <UtensilsCrossed className="w-8 h-8 text-amber-400 mb-4" />
              <p className="text-xl font-semibold text-center">
                Bares e Restaurantes
              </p>
              <p className="text-sm text-white/60 text-center mt-1">
                A trilha perfeita para envolver seu público
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Texto Persuasivo */}
        <div className="max-w-4xl mx-auto mt-12 text-white/85 leading-relaxed text-center md:text-left">
          <p>
            Jeison Brun entrega versões acústicas marcantes de clássicos nacionais e internacionais,
            criando a atmosfera perfeita — do jantar intimista ao evento corporativo animado.
          </p>
        </div>
      </div>
    </section>
  );
}
