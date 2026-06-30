import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { FileText, Download, Printer } from "lucide-react";
import {
  ageFromDate, getHabitants, getMenages, getQuartiers,
} from "@/lib/recensement-store";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { toast } from "sonner";

export const Route = createFileRoute("/_admin/rapports")({
  head: () => ({ meta: [{ title: "Rapports — RecVillage" }] }),
  component: RapportsPage,
});

function RapportsPage() {
  const [data, setData] = useState({ h: [] as ReturnType<typeof getHabitants>, m: [] as ReturnType<typeof getMenages>, q: [] as ReturnType<typeof getQuartiers> });
  useEffect(() => {
    const reload = () => setData({ h: getHabitants(), m: getMenages(), q: getQuartiers() });
    reload();
    window.addEventListener("rv:change", reload);
    return () => window.removeEventListener("rv:change", reload);
  }, []);

  const { h, m, q } = data;
  const moyAge = h.length ? Math.round(h.reduce((s, x) => s + ageFromDate(x.dateNaissance), 0) / h.length) : 0;
  const hommes = h.filter((x) => x.sexe === "M").length;
  const femmes = h.length - hommes;
  const scolarises = h.filter((x) => x.niveauEducation !== "aucun").length;
  const tauxScol = h.length ? Math.round((scolarises / h.length) * 100) : 0;
  const moyParMenage = m.length ? (h.length / m.length).toFixed(1) : "0";

  const printPage = () => window.print();
  const exportJSON = () => {
    const blob = new Blob([JSON.stringify({ habitants: h, menages: m, quartiers: q }, null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `recensement-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    toast.success("Export JSON téléchargé");
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-bold flex items-center gap-2">
            <FileText className="h-7 w-7 text-primary" /> Rapports
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">Synthèse officielle du recensement en cours.</p>
        </div>
        <div className="flex gap-2 print:hidden">
          <Button variant="outline" onClick={printPage}><Printer className="mr-2 h-4 w-4" /> Imprimer</Button>
          <Button onClick={exportJSON}><Download className="mr-2 h-4 w-4" /> Export JSON</Button>
        </div>
      </div>

      <Card className="overflow-hidden">
        <div className="bg-gradient-hero p-6 text-primary-foreground">
          <div className="text-xs font-semibold uppercase tracking-wider text-white/70">Rapport synthétique</div>
          <h2 className="mt-1 font-display text-2xl font-bold">Recensement communal — Édition {new Date().getFullYear()}</h2>
          <p className="mt-1 text-sm text-white/85">Document généré le {new Date().toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" })}</p>
        </div>
        <CardContent className="space-y-8 p-6 sm:p-8">
          <section>
            <h3 className="font-display text-lg font-semibold">1. Population totale</h3>
            <div className="mt-3 grid gap-4 sm:grid-cols-4">
              {[
                { l: "Habitants", v: h.length },
                { l: "Ménages", v: m.length },
                { l: "Quartiers", v: q.length },
                { l: "Pers. / ménage", v: moyParMenage },
              ].map((s) => (
                <div key={s.l} className="rounded-lg border bg-card p-4">
                  <div className="text-xs uppercase tracking-wider text-muted-foreground">{s.l}</div>
                  <div className="mt-1 font-display text-2xl font-bold">{s.v}</div>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h3 className="font-display text-lg font-semibold">2. Indicateurs démographiques</h3>
            <ul className="mt-3 space-y-2 text-sm">
              <li><span className="text-muted-foreground">Âge moyen : </span><strong>{moyAge} ans</strong></li>
              <li><span className="text-muted-foreground">Hommes : </span><strong>{hommes}</strong> ({h.length ? Math.round((hommes / h.length) * 100) : 0} %)</li>
              <li><span className="text-muted-foreground">Femmes : </span><strong>{femmes}</strong> ({h.length ? Math.round((femmes / h.length) * 100) : 0} %)</li>
              <li><span className="text-muted-foreground">Taux de scolarisation (au moins primaire) : </span><strong>{tauxScol} %</strong></li>
            </ul>
          </section>

          <section>
            <h3 className="font-display text-lg font-semibold">3. Répartition par quartier</h3>
            <table className="mt-3 w-full text-sm">
              <thead>
                <tr className="border-b text-left text-xs uppercase tracking-wider text-muted-foreground">
                  <th className="py-2">Quartier</th>
                  <th className="py-2">Habitants</th>
                  <th className="py-2">Ménages</th>
                  <th className="py-2">Densité (hab/ha)</th>
                </tr>
              </thead>
              <tbody>
                {q.map((qx) => {
                  const hh = h.filter((p) => p.quartierId === qx.id).length;
                  const mm = m.filter((mx) => mx.quartierId === qx.id).length;
                  const dens = qx.superficie ? (hh / qx.superficie).toFixed(1) : "—";
                  return (
                    <tr key={qx.id} className="border-b">
                      <td className="py-2 font-medium">{qx.nom}</td>
                      <td className="py-2">{hh}</td>
                      <td className="py-2">{mm}</td>
                      <td className="py-2">{dens}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </section>

          <div className="border-t pt-4 text-xs text-muted-foreground">
            Document à usage interne. Les données individuelles restent confidentielles conformément
            à la réglementation en vigueur.
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
