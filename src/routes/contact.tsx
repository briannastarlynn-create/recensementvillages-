import { createFileRoute } from "@tanstack/react-router";
import { PublicHeader, PublicFooter } from "@/components/public-layout";
import { Mail, Phone, MapPin, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import { useState } from "react";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — RecVillage" },
      { name: "description", content: "Contactez la mairie de RecVillage : adresse, téléphone, formulaire de contact." },
      { property: "og:title", content: "Contact — RecVillage" },
      { property: "og:description", content: "Coordonnées et formulaire de contact de la mairie." },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const [loading, setLoading] = useState(false);
  return (
    <div className="min-h-screen bg-background">
      <PublicHeader />
      <section className="relative overflow-hidden bg-gradient-hero py-20 text-primary-foreground sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <h1 className="font-display text-4xl font-bold sm:text-5xl">Contactez la mairie</h1>
          <p className="mt-3 max-w-2xl text-white/85">
            Une question, une remarque sur le recensement ? Notre équipe vous répond.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr]">
          <div className="space-y-4">
            {[
              { icon: MapPin, t: "Adresse", d: "Place de la Mairie\nBP 001 — RecVillage" },
              { icon: Phone, t: "Téléphone", d: "+221 33 000 00 00" },
              { icon: Mail, t: "Email", d: "contact@recvillage.fr" },
              { icon: Clock, t: "Horaires", d: "Lun-Ven : 08h-17h\nSam : 09h-12h" },
            ].map((c) => (
              <div key={c.t} className="flex gap-4 rounded-xl border bg-card p-5 shadow-card">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-gradient-accent text-primary-foreground">
                  <c.icon className="h-5 w-5" />
                </div>
                <div>
                  <div className="font-semibold">{c.t}</div>
                  <div className="mt-1 whitespace-pre-line text-sm text-muted-foreground">{c.d}</div>
                </div>
              </div>
            ))}
          </div>

          <form
            className="rounded-2xl border bg-card p-6 shadow-card sm:p-8"
            onSubmit={(e) => {
              e.preventDefault();
              setLoading(true);
              setTimeout(() => { setLoading(false); toast.success("Message envoyé. Nous vous répondrons rapidement."); (e.target as HTMLFormElement).reset(); }, 700);
            }}
          >
            <h2 className="font-display text-2xl font-bold">Écrivez-nous</h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label htmlFor="nom">Nom complet</Label>
                <Input id="nom" required />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" required />
              </div>
              <div className="space-y-1.5 sm:col-span-2">
                <Label htmlFor="sujet">Sujet</Label>
                <Input id="sujet" required />
              </div>
              <div className="space-y-1.5 sm:col-span-2">
                <Label htmlFor="msg">Message</Label>
                <Textarea id="msg" rows={6} required />
              </div>
            </div>
            <Button type="submit" disabled={loading} className="mt-6 w-full sm:w-auto">
              {loading ? "Envoi…" : "Envoyer le message"}
            </Button>
          </form>
        </div>
      </section>
      <PublicFooter />
    </div>
  );
}
