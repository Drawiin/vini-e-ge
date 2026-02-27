import Image from "next/image";
import { Countdown } from "@/components/countdown";
import { Separator } from "@/components/ui/separator";

export default function Home() {
  return (
    <main className="min-h-dvh">
      {/* Hero */}
      <section className="relative flex min-h-dvh items-center justify-center">
        <Image
          src="/hero.jpg"
          alt="Geise & Vinicius"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black/40" />

        <div className="relative z-10 flex flex-col items-center gap-8 px-6 text-center text-white">
          <blockquote className="max-w-sm font-serif text-sm italic leading-relaxed text-white/80">
            &ldquo;Sabemos que tudo o que Deus faz é eterno, e foi ele quem
            escreveu a nossa história.&rdquo;
          </blockquote>

          <Separator className="w-16 bg-white/40" />

          <h1 className="font-script text-7xl leading-tight md:text-8xl">
            Geise & Vinicius
          </h1>

          <Separator className="w-16 bg-white/40" />

          <div className="flex flex-col items-center gap-1">
            <span className="text-[0.65rem] font-semibold uppercase tracking-[0.4em] text-white/70">
              Março
            </span>

            <div className="flex items-center gap-5">
              <div className="h-px w-14 bg-white/40" />
              <span className="font-serif text-7xl font-light">21</span>
              <div className="h-px w-14 bg-white/40" />
            </div>

            <div className="flex items-center gap-2 text-[0.65rem] font-medium uppercase tracking-[0.25em] text-white/70">
              <span>Sábado</span>
              <span className="text-gold">·</span>
              <span>2026</span>
              <span className="text-gold">·</span>
              <span>20h</span>
            </div>
          </div>

          <Separator className="w-16 bg-white/40" />

          <Countdown />
        </div>
      </section>

      {/* Ceremony & Reception */}
      <section className="flex flex-col items-center gap-16 px-6 py-20 md:flex-row md:justify-center md:gap-24">
        <div className="flex flex-col items-center gap-3 text-center">
          <h2 className="text-[0.65rem] font-bold uppercase tracking-[0.4em] text-gold">
            Cerimônia
          </h2>
          <Separator className="w-10 bg-gold/40" />
          <p className="text-sm leading-relaxed text-muted-foreground">
            Catedral Nossa Senhora da Candelária
          </p>
          <p className="font-serif text-lg text-foreground">às 19h</p>
        </div>

        <div className="hidden h-24 w-px bg-border md:block" />

        <div className="flex flex-col items-center gap-3 text-center">
          <h2 className="text-[0.65rem] font-bold uppercase tracking-[0.4em] text-gold">
            Recepção
          </h2>
          <Separator className="w-10 bg-gold/40" />
          <p className="text-sm leading-relaxed text-muted-foreground">
            Rua São Paulo N°21
            <br />
            Bairro Cristo Redentor
          </p>
          <p className="font-serif text-lg text-foreground">20h</p>
        </div>
      </section>
    </main>
  );
}
