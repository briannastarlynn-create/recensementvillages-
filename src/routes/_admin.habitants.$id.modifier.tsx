import { createFileRoute, useParams } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { getHabitants, type Habitant } from "@/lib/recensement-store";
import { HabitantForm } from "./_admin.habitants.nouveau";

export const Route = createFileRoute("/_admin/habitants/$id/modifier")({
  head: () => ({ meta: [{ title: "Modifier un habitant — RecVillage" }] }),
  component: EditHabitant,
});

function EditHabitant() {
  const { id } = useParams({ from: "/_admin/habitants/$id/modifier" });
  const [h, setH] = useState<Habitant | undefined>();
  useEffect(() => { setH(getHabitants().find((x) => x.id === id)); }, [id]);
  if (!h) return <div className="text-sm text-muted-foreground">Habitant introuvable.</div>;
  return <HabitantForm existing={h} />;
}
