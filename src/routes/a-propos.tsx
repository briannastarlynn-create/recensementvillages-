import { createFileRoute } from "@tanstack/react-router";
import { PublicHeader, PublicFooter } from "@/components/public-layout";
import { MapPin, Trees, Users, Sparkles } from "lucide-react";

export const Route = createFileRoute("/a-propos")({
  head: () => ({
    meta: [
      { title: "Le village — RecVillage" },
      { name: "description", content: "Découvrez RecVillage : histoire, géographie, économie et patrimoine de notre commune." },
      { property: "og:title", content: "Le village — RecVillage" },
      { property: "og:description", content: "Histoire, géographie et patrimoine de notre commune." },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <div className="min-h-screen bg-background">
      <PublicHeader />
      <section className="relative overflow-hidden bg-gradient-hero py-20 text-primary-foreground sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="text-xs font-semibold uppercase tracking-wider text-white/70">Présentation</div>
          <h1 className="mt-3 font-display text-4xl font-bold sm:text-5xl">Le village de RecVillage</h1>
          <p className="mt-4 max-w-2xl text-lg text-white/85">
            Une commune rurale ancrée dans son territoire, riche de son histoire et tournée
            vers la modernisation de sa gouvernance.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="grid gap-12 lg:grid-cols-[2fr_1fr]">
          <div className="prose prose-neutral max-w-none">
            <h2 className="font-display text-2xl font-bold">Une histoire séculaire</h2>
            <p className="text-muted-foreground">
              Fondé il y a plus de trois siècles, RecVillage s'est développé autour de son marché
              hebdomadaire et de ses terres agricoles fertiles. Le village a su préserver ses
              traditions tout en s'ouvrant aux outils numériques pour mieux servir ses habitants.
            </p>
            <h2 className="mt-8 font-display text-2xl font-bold">Géographie</h2>
            <p className="text-muted-foreground">
              Le village s'étend sur 45 km², traversé par la rivière Sankuru et entouré de zones
              agricoles. Il est organisé en 12 quartiers, chacun ayant son propre comité de
              développement.
            </p>
            <h2 className="mt-8 font-display text-2xl font-bold">Économie locale</h2>
            <p className="text-muted-foreground">
              L'agriculture (mil, sorgho, arachide) reste l'activité dominante, complétée par
              l'artisanat, le petit commerce et un secteur tertiaire en croissance grâce au
              développement de l'éducation et de la santé.
            </p>
          </div>
          <aside className="space-y-4">
            {[
              { icon: MapPin, label: "Superficie", value: "45 km²" },
              { icon: Users, label: "Population estimée", value: "3 200 habitants" },
              { icon: Trees, label: "Quartiers", value: "12 zones" },
              { icon: Sparkles, label: "Année de fondation", value: "1712" },
            ].map((s) => (
              <div key={s.label} className="rounded-xl border bg-card p-5 shadow-card">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-accent text-primary-foreground">
                  <s.icon className="h-5 w-5" />
                </div>
                <div className="mt-3 text-xs uppercase tracking-wider text-muted-foreground">{s.label}</div>
                <div className="mt-1 font-display text-xl font-semibold">{s.value}</div>
              </div>
            ))}
          </aside>
        </div>
      </section>
      <PublicFooter />
    </div>
  );
}
