import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Users, ClipboardList, BarChart3, ShieldCheck, ArrowRight, MapPin,
  CalendarCheck, Building2, BookOpen,
} from "lucide-react";
import { PublicHeader, PublicFooter } from "@/components/public-layout";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "RecVillage — Recensement officiel du village" },
      { name: "description", content: "Plateforme communale de recensement : enregistrement des habitants, gestion des ménages et statistiques démographiques." },
      { property: "og:title", content: "RecVillage — Recensement officiel du village" },
      { property: "og:description", content: "Plateforme communale de recensement : habitants, ménages et statistiques." },
    ],
  }),
  component: HomePage,
});

const features = [
  { icon: ClipboardList, title: "Saisie structurée", text: "Formulaire complet conforme aux normes : identité, profession, foyer, scolarité." },
  { icon: Users, title: "Gestion des ménages", text: "Regroupement par foyer, chef de ménage, type de logement, adresse." },
  { icon: MapPin, title: "Quartiers & zones", text: "Découpage géographique du village avec statistiques par zone." },
  { icon: BarChart3, title: "Tableau de bord", text: "Pyramide des âges, répartition par sexe, professions, scolarisation." },
  { icon: ShieldCheck, title: "Données protégées", text: "Stockage sécurisé, accès contrôlé, traçabilité des modifications." },
  { icon: BookOpen, title: "Rapports exportables", text: "Génération de rapports synthétiques pour les autorités." },
];

const steps = [
  { n: "01", title: "Préparation", text: "Découpage du territoire en quartiers et désignation des agents recenseurs." },
  { n: "02", title: "Collecte", text: "Visite des ménages et saisie directe dans la plateforme via tablette ou téléphone." },
  { n: "03", title: "Validation", text: "Contrôle qualité et consolidation par les superviseurs communaux." },
  { n: "04", title: "Publication", text: "Tableau de bord public et rapports officiels transmis aux autorités." },
];

function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <PublicHeader />

      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-hero opacity-95" />
        <div
          className="absolute inset-0 opacity-[0.08]"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
            backgroundSize: "32px 32px",
          }}
        />
        <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:py-36">
          <div className="max-w-3xl text-primary-foreground">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-medium backdrop-blur">
              <CalendarCheck className="h-3.5 w-3.5" />
              Campagne nationale 2026 — en cours
            </div>
            <h1 className="mt-6 font-display text-4xl font-bold leading-tight text-balance sm:text-5xl lg:text-6xl">
              Recensement officiel de la population du village
            </h1>
            <p className="mt-5 max-w-2xl text-lg text-white/85 sm:text-xl">
              Une plateforme moderne pour collecter, organiser et analyser les données démographiques
              de notre commune avec rigueur, transparence et respect de la vie privée.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild size="lg" variant="secondary" className="font-semibold">
                <Link to="/tableau-de-bord">
                  Accéder au tableau de bord <ArrowRight className="ml-1.5 h-4 w-4" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="border-white/30 bg-white/10 text-white backdrop-blur hover:bg-white/20 hover:text-white">
                <Link to="/recensement">En savoir plus</Link>
              </Button>
            </div>
          </div>

          {/* stats bar */}
          <div className="mt-14 grid grid-cols-2 gap-4 rounded-xl border border-white/15 bg-white/5 p-6 backdrop-blur sm:grid-cols-4">
            {[
              { v: "3 200+", l: "Habitants estimés" },
              { v: "640", l: "Ménages identifiés" },
              { v: "12", l: "Quartiers" },
              { v: "18", l: "Agents recenseurs" },
            ].map((s) => (
              <div key={s.l}>
                <div className="font-display text-3xl font-bold text-primary-foreground">{s.v}</div>
                <div className="mt-1 text-xs uppercase tracking-wider text-white/70">{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:py-28">
        <div className="mx-auto max-w-2xl text-center">
          <div className="text-xs font-semibold uppercase tracking-wider text-primary">Fonctionnalités</div>
          <h2 className="mt-3 font-display text-3xl font-bold sm:text-4xl">Une plateforme pensée pour le terrain</h2>
          <p className="mt-4 text-muted-foreground">
            Tous les outils nécessaires aux agents recenseurs, superviseurs et autorités communales.
          </p>
        </div>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f) => (
            <div
              key={f.title}
              className="group rounded-xl border bg-card p-6 shadow-card transition-all hover:-translate-y-0.5 hover:shadow-elegant"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-gradient-accent text-primary-foreground">
                <f.icon className="h-5 w-5" />
              </div>
              <h3 className="mt-4 font-display text-lg font-semibold">{f.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{f.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* PROCESS */}
      <section className="bg-muted/30 py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid gap-12 lg:grid-cols-[1fr_2fr] lg:items-start">
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-primary">Méthodologie</div>
              <h2 className="mt-3 font-display text-3xl font-bold sm:text-4xl">Le recensement en 4 étapes</h2>
              <p className="mt-4 text-muted-foreground">
                Un processus rigoureux conforme aux standards de l'INS et aux recommandations
                des Nations Unies pour le recensement de population.
              </p>
            </div>
            <ol className="grid gap-4 sm:grid-cols-2">
              {steps.map((s) => (
                <li key={s.n} className="rounded-xl border bg-card p-6 shadow-card">
                  <div className="font-display text-3xl font-bold text-primary">{s.n}</div>
                  <div className="mt-2 font-semibold">{s.title}</div>
                  <p className="mt-1.5 text-sm text-muted-foreground">{s.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:py-28">
        <div className="overflow-hidden rounded-2xl bg-gradient-hero p-10 text-primary-foreground shadow-elegant sm:p-14">
          <div className="grid gap-6 sm:grid-cols-[2fr_1fr] sm:items-center">
            <div>
              <Building2 className="h-8 w-8 text-white/80" />
              <h2 className="mt-3 font-display text-3xl font-bold sm:text-4xl">Vous êtes agent recenseur ?</h2>
              <p className="mt-3 text-white/85">
                Connectez-vous à votre espace pour saisir les habitants, gérer les ménages
                et consulter vos statistiques.
              </p>
            </div>
            <div className="flex sm:justify-end">
              <Button asChild size="lg" variant="secondary" className="font-semibold">
                <Link to="/tableau-de-bord">
                  Ouvrir l'espace agent <ArrowRight className="ml-1.5 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <PublicFooter />
    </div>
  );
}
