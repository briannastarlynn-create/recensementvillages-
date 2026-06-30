import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Plus, Pencil, Trash2, Home as HomeIcon } from "lucide-react";
import {
  deleteMenage, getHabitants, getMenages, getQuartiers, saveMenage,
  type Menage, type Quartier,
} from "@/lib/recensement-store";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import {
  Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle,
} from "@/components/ui/dialog";
import {
  AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent,
  AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { toast } from "sonner";

export const Route = createFileRoute("/_admin/menages")({
  head: () => ({ meta: [{ title: "Ménages — RecVillage" }] }),
  component: MenagesPage,
});

function MenagesPage() {
  const [menages, setMenages] = useState<Menage[]>([]);
  const [quartiers, setQuartiers] = useState<Quartier[]>([]);
  const [habs, setHabs] = useState<ReturnType<typeof getHabitants>>([]);
  const [edit, setEdit] = useState<Partial<Menage> | null>(null);

  useEffect(() => {
    const reload = () => { setMenages(getMenages()); setQuartiers(getQuartiers()); setHabs(getHabitants()); };
    reload();
    window.addEventListener("rv:change", reload);
    return () => window.removeEventListener("rv:change", reload);
  }, []);

  const submit = () => {
    if (!edit?.numero || !edit?.adresse || !edit?.quartierId) {
      toast.error("Numéro, adresse et quartier obligatoires"); return;
    }
    saveMenage({
      id: edit.id,
      numero: edit.numero,
      adresse: edit.adresse,
      quartierId: edit.quartierId,
      typeLogement: (edit.typeLogement as any) ?? "maison",
      chefMenageId: edit.chefMenageId,
    });
    toast.success(edit.id ? "Ménage mis à jour" : "Ménage créé");
    setEdit(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-bold flex items-center gap-2">
            <HomeIcon className="h-7 w-7 text-primary" /> Ménages
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">{menages.length} ménages enregistrés</p>
        </div>
        <Dialog open={!!edit} onOpenChange={(o) => !o && setEdit(null)}>
          <Button onClick={() => setEdit({ typeLogement: "maison" })}>
            <Plus className="mr-2 h-4 w-4" /> Nouveau ménage
          </Button>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>{edit?.id ? "Modifier" : "Nouveau"} ménage</DialogTitle>
              <DialogDescription>Foyer regroupant plusieurs habitants sous une même adresse.</DialogDescription>
            </DialogHeader>
            <div className="grid gap-4">
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <Label>Numéro *</Label>
                  <Input value={edit?.numero ?? ""} onChange={(e) => setEdit({ ...edit, numero: e.target.value })} placeholder="M-001" />
                </div>
                <div className="space-y-1.5">
                  <Label>Type de logement</Label>
                  <Select value={edit?.typeLogement ?? "maison"} onValueChange={(v) => setEdit({ ...edit, typeLogement: v as any })}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="maison">Maison</SelectItem>
                      <SelectItem value="appartement">Appartement</SelectItem>
                      <SelectItem value="concession">Concession</SelectItem>
                      <SelectItem value="autre">Autre</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="space-y-1.5">
                <Label>Adresse *</Label>
                <Input value={edit?.adresse ?? ""} onChange={(e) => setEdit({ ...edit, adresse: e.target.value })} />
              </div>
              <div className="space-y-1.5">
                <Label>Quartier *</Label>
                <Select value={edit?.quartierId} onValueChange={(v) => setEdit({ ...edit, quartierId: v })}>
                  <SelectTrigger><SelectValue placeholder="Sélectionner" /></SelectTrigger>
                  <SelectContent>
                    {quartiers.map((q) => <SelectItem key={q.id} value={q.id}>{q.nom}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setEdit(null)}>Annuler</Button>
              <Button onClick={submit}>Enregistrer</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      <Card>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>N°</TableHead>
              <TableHead>Adresse</TableHead>
              <TableHead>Quartier</TableHead>
              <TableHead>Type</TableHead>
              <TableHead>Membres</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {menages.length === 0 ? (
              <TableRow><TableCell colSpan={6} className="py-10 text-center text-sm text-muted-foreground">Aucun ménage.</TableCell></TableRow>
            ) : menages.map((m) => (
              <TableRow key={m.id}>
                <TableCell className="font-mono font-medium">{m.numero}</TableCell>
                <TableCell>{m.adresse}</TableCell>
                <TableCell>{quartiers.find((q) => q.id === m.quartierId)?.nom || "—"}</TableCell>
                <TableCell><Badge variant="outline" className="capitalize">{m.typeLogement}</Badge></TableCell>
                <TableCell>{habs.filter((h) => h.menageId === m.id).length}</TableCell>
                <TableCell className="text-right">
                  <div className="flex justify-end gap-1">
                    <Button variant="ghost" size="icon" onClick={() => setEdit(m)}><Pencil className="h-4 w-4" /></Button>
                    <AlertDialog>
                      <AlertDialogTrigger asChild>
                        <Button variant="ghost" size="icon"><Trash2 className="h-4 w-4 text-destructive" /></Button>
                      </AlertDialogTrigger>
                      <AlertDialogContent>
                        <AlertDialogHeader>
                          <AlertDialogTitle>Supprimer ce ménage ?</AlertDialogTitle>
                          <AlertDialogDescription>Les habitants resteront enregistrés mais ne seront plus rattachés.</AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                          <AlertDialogCancel>Annuler</AlertDialogCancel>
                          <AlertDialogAction onClick={() => { deleteMenage(m.id); toast.success("Ménage supprimé"); }}>Supprimer</AlertDialogAction>
                        </AlertDialogFooter>
                      </AlertDialogContent>
                    </AlertDialog>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>
    </div>
  );
}
