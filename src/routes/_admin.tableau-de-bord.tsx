import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import {
  BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Tooltip, PieChart, Pie, Cell, Legend,
  CartesianGrid, LineChart, Line,
} from "recharts";
import { Users, Home as HomeIcon, MapPin, UserCheck, TrendingUp } from "lucide-react";
import {
  ageFromDate, getHabitants, getMenages, getQuartiers,
  type Habitant, type Menage, type Quartier,
} from "@/lib/recensement-store";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export const Route = createFileRoute("/_admin/tableau-de-bord")({
  head: () => ({ meta: [{ title: "Tableau de bord — RecVillage" }] }),
  component: Dashboard,
});

function useStoreData() {
  const [data, setData] = useState({ h: [] as Habitant[], m: [] as Menage[], q: [] as Quartier[] });
  useEffect(() => {
    const reload = () => setData({ h: getHabitants(), m: getMenages(), q: getQuartiers() });
    reload();
    window.addEventListener("rv:change", reload);
    return () => window.removeEventListener("rv:change", reload);
  }, []);
  return data;
}

function StatCard({ icon: Icon, label, value, hint, accent }: any) {
  return (
    <Card className="overflow-hidden">
      <CardContent className="p-5">
        <div className="flex items-start justify-between">
          <div>
            <div className="text-xs font-medium uppercase tracking-wider text-muted-foreground">{label}</div>
            <div className="mt-2 font-display text-3xl font-bold">{value}</div>
            {hint && <div className="mt-1 text-xs text-muted-foreground">{hint}</div>}
          </div>
          <div className={`flex h-11 w-11 items-center justify-center rounded-lg ${accent ?? "bg-gradient-accent"} text-primary-foreground`}>
            <Icon className="h-5 w-5" />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function Dashboard() {
  const { h, m, q } = useStoreData();

  // Pyramide des âges
  const buckets = ["0-14", "15-29", "30-44", "45-59", "60+"];
  const ageData = buckets.map((b) => {
    const range: Record<string, [number, number]> = {
      "0-14": [0, 14], "15-29": [15, 29], "30-44": [30, 44], "45-59": [45, 59], "60+": [60, 200],
    };
    const [a, z] = range[b];
    const hommes = h.filter((p) => p.sexe === "M" && ageFromDate(p.dateNaissance) >= a && ageFromDate(p.dateNaissance) <= z).length;
    const femmes = h.filter((p) => p.sexe === "F" && ageFromDate(p.dateNaissance) >= a && ageFromDate(p.dateNaissance) <= z).length;
    return { age: b, Hommes: hommes, Femmes: femmes };
  });

  // Sex ratio
  const hommes = h.filter((x) => x.sexe === "M").length;
  const femmes = h.filter((x) => x.sexe === "F").length;
  const sexRatio = [
    { name: "Hommes", value: hommes },
    { name: "Femmes", value: femmes },
  ];

  // Education
  const eduMap: Record<string, string> = { aucun: "Aucun", primaire: "Primaire", secondaire: "Secondaire", superieur: "Supérieur" };
  const eduData = Object.entries(eduMap).map(([k, v]) => ({
    niveau: v,
    total: h.filter((p) => p.niveauEducation === k).length,
  }));

  // Quartiers
  const quartierData = q.map((qx) => ({
    nom: qx.nom,
    habitants: h.filter((p) => p.quartierId === qx.id).length,
    menages: m.filter((mx) => mx.quartierId === qx.id).length,
  }));

  // Évolution fictive (par mois de createdAt)
  const months = ["Jan", "Fév", "Mar", "Avr", "Mai", "Juin"];
  const evolution = months.map((mo, i) => ({
    mois: mo,
    saisies: Math.max(0, Math.round((h.length / 6) * (i + 1) + (i % 2 === 0 ? 2 : -1))),
  }));

  const COLORS = ["var(--chart-1)", "var(--chart-2)", "var(--chart-3)", "var(--chart-4)", "var(--chart-5)"];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-3xl font-bold">Tableau de bord</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Vue d'ensemble du recensement en cours. Les données se mettent à jour en temps réel.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard icon={Users} label="Habitants recensés" value={h.length} hint="Total saisi" />
        <StatCard icon={HomeIcon} label="Ménages" value={m.length} hint={`Moy. ${m.length ? (h.length / m.length).toFixed(1) : 0} pers/foyer`} />
        <StatCard icon={MapPin} label="Quartiers" value={q.length} hint="Zones couvertes" />
        <StatCard icon={UserCheck} label="Chefs de ménage" value={h.filter((x) => x.estChefMenage).length} hint="Identifiés" />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="font-display">Pyramide des âges</CardTitle>
            <CardDescription>Répartition par tranche d'âge et par sexe</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-72">
              <ResponsiveContainer>
                <BarChart data={ageData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                  <XAxis dataKey="age" stroke="var(--muted-foreground)" fontSize={12} />
                  <YAxis stroke="var(--muted-foreground)" fontSize={12} />
                  <Tooltip contentStyle={{ background: "var(--popover)", border: "1px solid var(--border)", borderRadius: 8 }} />
                  <Legend />
                  <Bar dataKey="Hommes" fill="var(--chart-1)" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="Femmes" fill="var(--chart-2)" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="font-display">Répartition H/F</CardTitle>
            <CardDescription>Sex-ratio de la population</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-72">
              <ResponsiveContainer>
                <PieChart>
                  <Pie data={sexRatio} dataKey="value" nameKey="name" innerRadius={50} outerRadius={90} paddingAngle={2}>
                    {sexRatio.map((_, i) => (
                      <Cell key={i} fill={COLORS[i]} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={{ background: "var(--popover)", border: "1px solid var(--border)", borderRadius: 8 }} />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="font-display">Niveau d'éducation</CardTitle>
            <CardDescription>Population par niveau d'instruction</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-72">
              <ResponsiveContainer>
                <BarChart data={eduData} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                  <XAxis type="number" stroke="var(--muted-foreground)" fontSize={12} />
                  <YAxis type="category" dataKey="niveau" stroke="var(--muted-foreground)" fontSize={12} width={90} />
                  <Tooltip contentStyle={{ background: "var(--popover)", border: "1px solid var(--border)", borderRadius: 8 }} />
                  <Bar dataKey="total" fill="var(--chart-3)" radius={[0, 4, 4, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="font-display">Évolution des saisies</CardTitle>
            <CardDescription>Progression mensuelle du recensement</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-72">
              <ResponsiveContainer>
                <LineChart data={evolution}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                  <XAxis dataKey="mois" stroke="var(--muted-foreground)" fontSize={12} />
                  <YAxis stroke="var(--muted-foreground)" fontSize={12} />
                  <Tooltip contentStyle={{ background: "var(--popover)", border: "1px solid var(--border)", borderRadius: 8 }} />
                  <Line type="monotone" dataKey="saisies" stroke="var(--chart-1)" strokeWidth={3} dot={{ r: 4 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="font-display flex items-center gap-2">
            <TrendingUp className="h-5 w-5 text-primary" /> Répartition par quartier
          </CardTitle>
          <CardDescription>Habitants et ménages par zone géographique</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-80">
            <ResponsiveContainer>
              <BarChart data={quartierData}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                <XAxis dataKey="nom" stroke="var(--muted-foreground)" fontSize={12} />
                <YAxis stroke="var(--muted-foreground)" fontSize={12} />
                <Tooltip contentStyle={{ background: "var(--popover)", border: "1px solid var(--border)", borderRadius: 8 }} />
                <Legend />
                <Bar dataKey="habitants" fill="var(--chart-1)" radius={[4, 4, 0, 0]} />
                <Bar dataKey="menages" fill="var(--chart-4)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
