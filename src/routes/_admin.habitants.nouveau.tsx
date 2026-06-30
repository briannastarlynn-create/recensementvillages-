import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ArrowLeft, Save } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { toast } from "sonner";
import {
  getMenages, getQuartiers, saveHabitant,
  type Habitant, type Menage, type Quartier,
} from "@/lib/recensement-store";

export const Route = createFileRoute("/_admin/habitants/nouveau")({
  head: () => ({ meta: [{ title: "Nouvel habitant — RecVillage" }] }),
  component: NewHabitant,
});

function NewHabitant() {
  return <HabitantForm />;
}

export function HabitantForm({ existing }: { existing?: Habitant }) {
  const nav = useNavigate();
  const [menages, setMenages] = useState<Menage[]>([]);
  const [quartiers, setQuartiers] = useState<Quartier[]>([]);
  const [f, setF] = useState<Partial<Habitant>>(
    existing ?? {
      sexe: "M",
      situationMatrimoniale: "celibataire",
      niveauEducation: "aucun",
    }
  );

  useEffect(() => {
    setMenages(getMenages());
    setQuartiers(getQuartiers());
  }, []);

  // si on présélectionne un ménage, hériter du quartier
  useEffect(() => {
    if (f.menageId) {
      const m = menages.find((x) => x.id === f.menageId);
      if (m && f.quartierId !== m.quartierId) setF((p) => ({ ...p, quartierId: m.quartierId }));
    }
  }, [f.menageId, menages]);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!f.nom || !f.prenom || !f.dateNaissance) {
      toast.error("Nom, prénom et date de naissance sont obligatoires");
      return;
    }
    saveHabitant({
      id: f.id,
      nom: f.nom!,
      prenom: f.prenom!,
      sexe: f.sexe as "M" | "F",
      dateNaissance: f.dateNaissance!,
      lieuNaissance: f.lieuNaissance,
      profession: f.profession,
      situationMatrimoniale: f.situationMatrimoniale as any,
      niveauEducation: f.niveauEducation as any,
      telephone: f.telephone,
      menageId: f.menageId,
      quartierId: f.quartierId,
      estChefMenage: !!f.estChefMenage,
    });
    toast.success(existing ? "Habitant mis à jour" : "Habitant enregistré");
    nav({ to: "/habitants" });
  };

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div>
        <Button asChild variant="ghost" size="sm" className="-ml-2">
          <Link to="/habitants"><ArrowLeft className="mr-1.5 h-4 w-4" /> Retour à la liste</Link>
        </Button>
        <h1 className="mt-2 font-display text-3xl font-bold">
          {existing ? "Modifier un habitant" : "Nouvel habitant"}
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Renseignez les informations conformément au questionnaire officiel.
        </p>
      </div>

      <form onSubmit={submit} className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle className="font-display text-lg">Identité</CardTitle>
            <CardDescription>Informations personnelles de l'habitant.</CardDescription>
          </CardHeader>
          <CardContent className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label htmlFor="nom">Nom *</Label>
              <Input id="nom" value={f.nom ?? ""} onChange={(e) => setF({ ...f, nom: e.target.value })} required />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="prenom">Prénom *</Label>
              <Input id="prenom" value={f.prenom ?? ""} onChange={(e) => setF({ ...f, prenom: e.target.value })} required />
            </div>
            <div className="space-y-1.5">
              <Label>Sexe *</Label>
              <Select value={f.sexe} onValueChange={(v) => setF({ ...f, sexe: v as any })}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="M">Masculin</SelectItem>
                  <SelectItem value="F">Féminin</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="dn">Date de naissance *</Label>
              <Input id="dn" type="date" value={f.dateNaissance?.slice(0, 10) ?? ""} onChange={(e) => setF({ ...f, dateNaissance: e.target.value })} required />
            </div>
            <div className="space-y-1.5 sm:col-span-2">
              <Label htmlFor="ln">Lieu de naissance</Label>
              <Input id="ln" value={f.lieuNaissance ?? ""} onChange={(e) => setF({ ...f, lieuNaissance: e.target.value })} />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="tel">Téléphone</Label>
              <Input id="tel" type="tel" value={f.telephone ?? ""} onChange={(e) => setF({ ...f, telephone: e.target.value })} />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="prof">Profession</Label>
              <Input id="prof" value={f.profession ?? ""} onChange={(e) => setF({ ...f, profession: e.target.value })} />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="font-display text-lg">Situation</CardTitle>
            <CardDescription>Situation matrimoniale et niveau d'éducation.</CardDescription>
          </CardHeader>
          <CardContent className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label>Situation matrimoniale</Label>
              <Select value={f.situationMatrimoniale} onValueChange={(v) => setF({ ...f, situationMatrimoniale: v as any })}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="celibataire">Célibataire</SelectItem>
                  <SelectItem value="marie">Marié(e)</SelectItem>
                  <SelectItem value="veuf">Veuf / Veuve</SelectItem>
                  <SelectItem value="divorce">Divorcé(e)</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-1.5">
              <Label>Niveau d'éducation</Label>
              <Select value={f.niveauEducation} onValueChange={(v) => setF({ ...f, niveauEducation: v as any })}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="aucun">Aucun</SelectItem>
                  <SelectItem value="primaire">Primaire</SelectItem>
                  <SelectItem value="secondaire">Secondaire</SelectItem>
                  <SelectItem value="superieur">Supérieur</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="font-display text-lg">Rattachement</CardTitle>
            <CardDescription>Ménage et quartier d'appartenance.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label>Ménage</Label>
                <Select value={f.menageId ?? "_none"} onValueChange={(v) => setF({ ...f, menageId: v === "_none" ? undefined : v })}>
                  <SelectTrigger><SelectValue placeholder="Sélectionner" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="_none">— Non rattaché —</SelectItem>
                    {menages.map((m) => <SelectItem key={m.id} value={m.id}>{m.numero} — {m.adresse}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-1.5">
                <Label>Quartier</Label>
                <Select value={f.quartierId ?? "_none"} onValueChange={(v) => setF({ ...f, quartierId: v === "_none" ? undefined : v })}>
                  <SelectTrigger><SelectValue placeholder="Sélectionner" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="_none">— Non défini —</SelectItem>
                    {quartiers.map((q) => <SelectItem key={q.id} value={q.id}>{q.nom}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Checkbox id="chef" checked={!!f.estChefMenage} onCheckedChange={(c) => setF({ ...f, estChefMenage: !!c })} />
              <Label htmlFor="chef" className="cursor-pointer text-sm font-normal">Cette personne est le chef de ménage</Label>
            </div>
          </CardContent>
        </Card>

        <div className="flex justify-end gap-2">
          <Button asChild type="button" variant="outline"><Link to="/habitants">Annuler</Link></Button>
          <Button type="submit"><Save className="mr-2 h-4 w-4" /> Enregistrer</Button>
        </div>
      </form>
    </div>
  );
}
