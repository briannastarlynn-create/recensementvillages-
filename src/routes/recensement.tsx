import { createFileRoute, Link } from "@tanstack/react-router";
import { PublicHeader, PublicFooter } from "@/components/public-layout";
import { Button } from "@/components/ui/button";
import { CheckCircle2, ShieldCheck, Clock, Users } from "lucide-react";

export const Route = createFileRoute("/recensement")({
  head: () => ({
    meta: [
      { title: "Le recensement — RecVillage" },
      { name: "description", content: "Comprenez les enjeux, le déroulement et la confidentialité du recensement communal." },
      { property: "og:title", content: "Le recensement — RecVillage" },
      { property: "og:description", content: "Enjeux, déroulement et confidentialité du recensement." },
    ],
  }),
  component: AboutCensus,
});

function AboutCensus() {
  return (
    <div className="min-h-screen bg-background">
      <PublicHeader />
      <section className="relative overflow-hidden bg-gradient-hero py-20 text-primary-foreground sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="text-xs font-semibold uppercase tracking-wider text-white/70">Information citoyenne</div>
          <h1 className="mt-3 font-display text-4xl font-bold sm:text-5xl">Comprendre le recensement</h1>
          <p className="mt-4 max-w-2xl text-lg text-white/85">
            Le recensement est un acte civique essentiel. Il permet de connaître précisément la
            population du village pour mieux planifier les services publics.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { icon: Users, t: "Pour qui ?", d: "Tous les habitants du village, sans exception : résidents permanents, nouveaux arrivants, enfants." },
            { icon: Clock, t: "Quand ?", d: "Du 1er mars au 30 juin 2026. Les agents passent à votre domicile sur rendez-vous." },
            { icon: ShieldCheck, t: "Confidentialité", d: "Vos données sont protégées par la loi. Seules les statistiques agrégées sont publiées." },
            { icon: CheckCircle2, t: "Obligatoire ?", d: "Oui, le recensement est obligatoire. Quelques minutes suffisent pour répondre." },
          ].map((b) => (
            <div key={b.t} className="rounded-xl border bg-card p-6 shadow-card">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-accent text-primary-foreground">
                <b.icon className="h-5 w-5" />
              </div>
              <div className="mt-3 font-display text-lg font-semibold">{b.t}</div>
              <p className="mt-1.5 text-sm text-muted-foreground">{b.d}</p>
            </div>
          ))}
        </div>

        <div className="mt-14 rounded-2xl border bg-card p-8 sm:p-12 shadow-card">
          <h2 className="font-display text-2xl font-bold sm:text-3xl">Vos droits en tant que citoyen</h2>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2">
            {[
              "Connaître l'identité de l'agent recenseur (carte professionnelle obligatoire).",
              "Refuser la collecte d'informations non prévues par le questionnaire officiel.",
              "Accéder à vos données et demander leur rectification.",
              "Être informé de l'utilisation faite des données collectées.",
            ].map((d) => (
              <li key={d} className="flex gap-3 text-sm">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-success" />
                <span className="text-muted-foreground">{d}</span>
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild><Link to="/contact">Nous contacter</Link></Button>
            <Button asChild variant="outline"><Link to="/tableau-de-bord">Espace agents</Link></Button>
          </div>
        </div>
      </section>
      <PublicFooter />
    </div>
  );
}
