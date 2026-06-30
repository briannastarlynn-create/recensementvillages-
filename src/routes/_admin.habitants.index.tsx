import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import {
  Plus, Search, Pencil, Trash2, Download, Users as UsersIcon,
} from "lucide-react";
import {
  ageFromDate, deleteHabitant, getHabitants, getMenages, getQuartiers,
  type Habitant, type Menage, type Quartier,
} from "@/lib/recensement-store";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import {
  AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent,
  AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { toast } from "sonner";

export const Route = createFileRoute("/_admin/habitants/")({
  head: () => ({ meta: [{ title: "Habitants — RecVillage" }] }),
  component: HabitantsList,
});

function HabitantsList() {
  const [habs, setHabs] = useState<Habitant[]>([]);
  const [menages, setMenages] = useState<Menage[]>([]);
  const [quartiers, setQuartiers] = useState<Quartier[]>([]);
  const [search, setSearch] = useState("");
  const [filterSexe, setFilterSexe] = useState<string>("tous");
  const [filterQuartier, setFilterQuartier] = useState<string>("tous");

  useEffect(() => {
    const reload = () => {
      setHabs(getHabitants());
      setMenages(getMenages());
      setQuartiers(getQuartiers());
    };
    reload();
    window.addEventListener("rv:change", reload);
    return () => window.removeEventListener("rv:change", reload);
  }, []);

  const filtered = useMemo(() => {
    return habs.filter((h) => {
      if (filterSexe !== "tous" && h.sexe !== filterSexe) return false;
      if (filterQuartier !== "tous" && h.quartierId !== filterQuartier) return false;
      const q = search.toLowerCase();
      if (q && !`${h.nom} ${h.prenom} ${h.profession ?? ""}`.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [habs, search, filterSexe, filterQuartier]);

  const exportCSV = () => {
    const header = ["Nom", "Prénom", "Sexe", "Âge", "Profession", "Situation", "Éducation", "Quartier"];
    const rows = filtered.map((h) => {
      const qu = quartiers.find((q) => q.id === h.quartierId)?.nom ?? "";
      return [h.nom, h.prenom, h.sexe, ageFromDate(h.dateNaissance), h.profession ?? "", h.situationMatrimoniale, h.niveauEducation, qu];
    });
    const csv = [header, ...rows].map((r) => r.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(",")).join("\n");
    const blob = new Blob(["\ufeff" + csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url; a.download = `habitants-${new Date().toISOString().slice(0, 10)}.csv`; a.click();
    URL.revokeObjectURL(url);
    toast.success("Export CSV téléchargé");
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-bold flex items-center gap-2">
            <UsersIcon className="h-7 w-7 text-primary" /> Habitants
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            {filtered.length} habitant{filtered.length > 1 ? "s" : ""} affiché{filtered.length > 1 ? "s" : ""} sur {habs.length}
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={exportCSV}>
            <Download className="mr-2 h-4 w-4" /> Exporter CSV
          </Button>
          <Button asChild>
            <Link to="/habitants/nouveau"><Plus className="mr-2 h-4 w-4" /> Nouvel habitant</Link>
          </Button>
        </div>
      </div>

      <Card>
        <CardContent className="p-4">
          <div className="grid gap-3 sm:grid-cols-[1fr_auto_auto]">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input placeholder="Rechercher par nom, prénom, profession…" value={search} onChange={(e) => setSearch(e.target.value)} className="pl-9" />
            </div>
            <Select value={filterSexe} onValueChange={setFilterSexe}>
              <SelectTrigger className="w-40"><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="tous">Tous les sexes</SelectItem>
                <SelectItem value="M">Hommes</SelectItem>
                <SelectItem value="F">Femmes</SelectItem>
              </SelectContent>
            </Select>
            <Select value={filterQuartier} onValueChange={setFilterQuartier}>
              <SelectTrigger className="w-48"><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="tous">Tous les quartiers</SelectItem>
                {quartiers.map((q) => <SelectItem key={q.id} value={q.id}>{q.nom}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      <Card>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Nom complet</TableHead>
              <TableHead>Sexe</TableHead>
              <TableHead>Âge</TableHead>
              <TableHead>Profession</TableHead>
              <TableHead>Quartier</TableHead>
              <TableHead>Ménage</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filtered.length === 0 ? (
              <TableRow><TableCell colSpan={7} className="py-10 text-center text-sm text-muted-foreground">
                Aucun habitant. <Link to="/habitants/nouveau" className="text-primary hover:underline">Ajouter le premier</Link>.
              </TableCell></TableRow>
            ) : filtered.map((h) => {
              const qu = quartiers.find((q) => q.id === h.quartierId);
              const me = menages.find((m) => m.id === h.menageId);
              return (
                <TableRow key={h.id}>
                  <TableCell>
                    <div className="font-medium">{h.nom.toUpperCase()} {h.prenom}</div>
                    {h.estChefMenage && <Badge variant="secondary" className="mt-1 text-[10px]">Chef de ménage</Badge>}
                  </TableCell>
                  <TableCell><Badge variant={h.sexe === "M" ? "default" : "outline"}>{h.sexe === "M" ? "Homme" : "Femme"}</Badge></TableCell>
                  <TableCell>{ageFromDate(h.dateNaissance)} ans</TableCell>
                  <TableCell className="text-muted-foreground">{h.profession || "—"}</TableCell>
                  <TableCell>{qu?.nom || "—"}</TableCell>
                  <TableCell className="text-muted-foreground">{me?.numero || "—"}</TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-1">
                      <Button asChild variant="ghost" size="icon">
                        <Link to="/habitants/$id/modifier" params={{ id: h.id }}><Pencil className="h-4 w-4" /></Link>
                      </Button>
                      <AlertDialog>
                        <AlertDialogTrigger asChild>
                          <Button variant="ghost" size="icon"><Trash2 className="h-4 w-4 text-destructive" /></Button>
                        </AlertDialogTrigger>
                        <AlertDialogContent>
                          <AlertDialogHeader>
                            <AlertDialogTitle>Supprimer cet habitant ?</AlertDialogTitle>
                            <AlertDialogDescription>
                              Cette action est irréversible. {h.nom} {h.prenom} sera retiré du recensement.
                            </AlertDialogDescription>
                          </AlertDialogHeader>
                          <AlertDialogFooter>
                            <AlertDialogCancel>Annuler</AlertDialogCancel>
                            <AlertDialogAction onClick={() => { deleteHabitant(h.id); toast.success("Habitant supprimé"); }}>Supprimer</AlertDialogAction>
                          </AlertDialogFooter>
                        </AlertDialogContent>
                      </AlertDialog>
                    </div>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </Card>
    </div>
  );
}
