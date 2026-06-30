import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Plus, Pencil, Trash2, MapPin } from "lucide-react";
import {
  deleteQuartier, getHabitants, getMenages, getQuartiers, saveQuartier,
  type Quartier,
} from "@/lib/recensement-store";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle,
} from "@/components/ui/dialog";
import {
  AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent,
  AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { toast } from "sonner";

export const Route = createFileRoute("/_admin/quartiers")({
  head: () => ({ meta: [{ title: "Quartiers — RecVillage" }] }),
  component: QuartiersPage,
});

function QuartiersPage() {
  const [list, setList] = useState<Quartier[]>([]);
  const [edit, setEdit] = useState<Partial<Quartier> | null>(null);
  const [hCount, setHCount] = useState<Record<string, number>>({});
  const [mCount, setMCount] = useState<Record<string, number>>({});

  useEffect(() => {
    const reload = () => {
      setList(getQuartiers());
      const habs = getHabitants();
      const mens = getMenages();
      const hc: Record<string, number> = {}, mc: Record<string, number> = {};
      habs.forEach((h) => { if (h.quartierId) hc[h.quartierId] = (hc[h.quartierId] ?? 0) + 1; });
      mens.forEach((m) => { mc[m.quartierId] = (mc[m.quartierId] ?? 0) + 1; });
      setHCount(hc); setMCount(mc);
    };
    reload();
    window.addEventListener("rv:change", reload);
    return () => window.removeEventListener("rv:change", reload);
  }, []);

  const submit = () => {
    if (!edit?.nom) { toast.error("Le nom est obligatoire"); return; }
    saveQuartier({ id: edit.id, nom: edit.nom, description: edit.description, superficie: edit.superficie });
    toast.success(edit.id ? "Quartier mis à jour" : "Quartier créé");
    setEdit(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-bold flex items-center gap-2">
            <MapPin className="h-7 w-7 text-primary" /> Quartiers
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">{list.length} quartier{list.length > 1 ? "s" : ""} défini{list.length > 1 ? "s" : ""}</p>
        </div>
        <Button onClick={() => setEdit({})}><Plus className="mr-2 h-4 w-4" /> Nouveau quartier</Button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((q) => (
          <Card key={q.id} className="overflow-hidden">
            <CardContent className="p-5">
              <div className="flex items-start justify-between">
                <div>
                  <div className="font-display text-xl font-semibold">{q.nom}</div>
                  {q.description && <div className="mt-1 text-sm text-muted-foreground">{q.description}</div>}
                </div>
                <div className="flex gap-1">
                  <Button variant="ghost" size="icon" onClick={() => setEdit(q)}><Pencil className="h-4 w-4" /></Button>
                  <AlertDialog>
                    <AlertDialogTrigger asChild>
                      <Button variant="ghost" size="icon"><Trash2 className="h-4 w-4 text-destructive" /></Button>
                    </AlertDialogTrigger>
                    <AlertDialogContent>
                      <AlertDialogHeader>
                        <AlertDialogTitle>Supprimer le quartier {q.nom} ?</AlertDialogTitle>
                        <AlertDialogDescription>Action irréversible.</AlertDialogDescription>
                      </AlertDialogHeader>
                      <AlertDialogFooter>
                        <AlertDialogCancel>Annuler</AlertDialogCancel>
                        <AlertDialogAction onClick={() => { deleteQuartier(q.id); toast.success("Supprimé"); }}>Supprimer</AlertDialogAction>
                      </AlertDialogFooter>
                    </AlertDialogContent>
                  </AlertDialog>
                </div>
              </div>
              <div className="mt-4 grid grid-cols-3 gap-2 border-t pt-4">
                <div>
                  <div className="text-[10px] uppercase tracking-wider text-muted-foreground">Habitants</div>
                  <div className="font-display text-lg font-bold">{hCount[q.id] ?? 0}</div>
                </div>
                <div>
                  <div className="text-[10px] uppercase tracking-wider text-muted-foreground">Ménages</div>
                  <div className="font-display text-lg font-bold">{mCount[q.id] ?? 0}</div>
                </div>
                <div>
                  <div className="text-[10px] uppercase tracking-wider text-muted-foreground">Superficie</div>
                  <div className="font-display text-lg font-bold">{q.superficie ?? "—"}<span className="text-xs font-normal text-muted-foreground"> ha</span></div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Dialog open={!!edit} onOpenChange={(o) => !o && setEdit(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{edit?.id ? "Modifier" : "Nouveau"} quartier</DialogTitle>
            <DialogDescription>Zone géographique du village.</DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-1.5">
              <Label>Nom *</Label>
              <Input value={edit?.nom ?? ""} onChange={(e) => setEdit({ ...edit, nom: e.target.value })} />
            </div>
            <div className="space-y-1.5">
              <Label>Description</Label>
              <Textarea rows={3} value={edit?.description ?? ""} onChange={(e) => setEdit({ ...edit, description: e.target.value })} />
            </div>
            <div className="space-y-1.5">
              <Label>Superficie (ha)</Label>
              <Input type="number" value={edit?.superficie ?? ""} onChange={(e) => setEdit({ ...edit, superficie: e.target.value ? Number(e.target.value) : undefined })} />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setEdit(null)}>Annuler</Button>
            <Button onClick={submit}>Enregistrer</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
