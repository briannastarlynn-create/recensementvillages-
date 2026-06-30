// Store de données local (localStorage) pour le recensement
// À migrer vers Lovable Cloud pour la production multi-utilisateur

export type Sexe = "M" | "F";
export type SituationMatrimoniale = "celibataire" | "marie" | "veuf" | "divorce";
export type NiveauEducation = "aucun" | "primaire" | "secondaire" | "superieur";

export interface Habitant {
  id: string;
  nom: string;
  prenom: string;
  sexe: Sexe;
  dateNaissance: string; // ISO
  lieuNaissance?: string;
  profession?: string;
  situationMatrimoniale: SituationMatrimoniale;
  niveauEducation: NiveauEducation;
  telephone?: string;
  menageId?: string;
  quartierId?: string;
  estChefMenage?: boolean;
  createdAt: string;
}

export interface Menage {
  id: string;
  numero: string;
  adresse: string;
  quartierId: string;
  chefMenageId?: string;
  typeLogement: "maison" | "appartement" | "concession" | "autre";
  createdAt: string;
}

export interface Quartier {
  id: string;
  nom: string;
  description?: string;
  superficie?: number; // ha
  createdAt: string;
}

const K_HAB = "rv_habitants";
const K_MEN = "rv_menages";
const K_QRT = "rv_quartiers";

function read<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}
function write<T>(key: string, value: T) {
  if (typeof window === "undefined") return;
  localStorage.setItem(key, JSON.stringify(value));
  window.dispatchEvent(new CustomEvent("rv:change", { detail: { key } }));
}

export const uid = () =>
  (typeof crypto !== "undefined" && crypto.randomUUID?.()) ||
  Math.random().toString(36).slice(2) + Date.now().toString(36);

// --- Quartiers ---
export const getQuartiers = (): Quartier[] => read<Quartier[]>(K_QRT, []);
export const saveQuartier = (q: Omit<Quartier, "id" | "createdAt"> & { id?: string }) => {
  const list = getQuartiers();
  if (q.id) {
    const idx = list.findIndex((x) => x.id === q.id);
    if (idx >= 0) list[idx] = { ...list[idx], ...q } as Quartier;
  } else {
    list.push({ ...q, id: uid(), createdAt: new Date().toISOString() });
  }
  write(K_QRT, list);
};
export const deleteQuartier = (id: string) => write(K_QRT, getQuartiers().filter((q) => q.id !== id));

// --- Ménages ---
export const getMenages = (): Menage[] => read<Menage[]>(K_MEN, []);
export const saveMenage = (m: Omit<Menage, "id" | "createdAt"> & { id?: string }) => {
  const list = getMenages();
  if (m.id) {
    const idx = list.findIndex((x) => x.id === m.id);
    if (idx >= 0) list[idx] = { ...list[idx], ...m } as Menage;
  } else {
    list.push({ ...m, id: uid(), createdAt: new Date().toISOString() });
  }
  write(K_MEN, list);
};
export const deleteMenage = (id: string) => write(K_MEN, getMenages().filter((m) => m.id !== id));

// --- Habitants ---
export const getHabitants = (): Habitant[] => read<Habitant[]>(K_HAB, []);
export const saveHabitant = (h: Omit<Habitant, "id" | "createdAt"> & { id?: string }) => {
  const list = getHabitants();
  if (h.id) {
    const idx = list.findIndex((x) => x.id === h.id);
    if (idx >= 0) list[idx] = { ...list[idx], ...h } as Habitant;
  } else {
    list.push({ ...h, id: uid(), createdAt: new Date().toISOString() });
  }
  write(K_HAB, list);
};
export const deleteHabitant = (id: string) => write(K_HAB, getHabitants().filter((h) => h.id !== id));

export function ageFromDate(iso: string): number {
  const d = new Date(iso);
  const diff = Date.now() - d.getTime();
  return Math.max(0, Math.floor(diff / (365.25 * 24 * 3600 * 1000)));
}

// Seed une seule fois pour démontrer l'app
export function seedIfEmpty() {
  if (typeof window === "undefined") return;
  if (getQuartiers().length > 0) return;
  const q1: Quartier = { id: uid(), nom: "Centre", description: "Quartier administratif", superficie: 12, createdAt: new Date().toISOString() };
  const q2: Quartier = { id: uid(), nom: "Marché", description: "Zone commerciale", superficie: 8, createdAt: new Date().toISOString() };
  const q3: Quartier = { id: uid(), nom: "Rivière", description: "Zone agricole", superficie: 25, createdAt: new Date().toISOString() };
  write(K_QRT, [q1, q2, q3]);

  const m1: Menage = { id: uid(), numero: "M-001", adresse: "Rue de la Paix", quartierId: q1.id, typeLogement: "concession", createdAt: new Date().toISOString() };
  const m2: Menage = { id: uid(), numero: "M-002", adresse: "Avenue du Marché", quartierId: q2.id, typeLogement: "maison", createdAt: new Date().toISOString() };
  write(K_MEN, [m1, m2]);

  const today = new Date();
  const dob = (years: number) => new Date(today.getFullYear() - years, 5, 12).toISOString();
  const habs: Habitant[] = [
    { id: uid(), nom: "Diallo", prenom: "Mamadou", sexe: "M", dateNaissance: dob(45), profession: "Agriculteur", situationMatrimoniale: "marie", niveauEducation: "primaire", menageId: m1.id, quartierId: q1.id, estChefMenage: true, createdAt: new Date().toISOString() },
    { id: uid(), nom: "Diallo", prenom: "Aïcha", sexe: "F", dateNaissance: dob(38), profession: "Commerçante", situationMatrimoniale: "marie", niveauEducation: "secondaire", menageId: m1.id, quartierId: q1.id, createdAt: new Date().toISOString() },
    { id: uid(), nom: "Diallo", prenom: "Ibrahim", sexe: "M", dateNaissance: dob(12), situationMatrimoniale: "celibataire", niveauEducation: "primaire", menageId: m1.id, quartierId: q1.id, createdAt: new Date().toISOString() },
    { id: uid(), nom: "Traoré", prenom: "Fatou", sexe: "F", dateNaissance: dob(29), profession: "Enseignante", situationMatrimoniale: "celibataire", niveauEducation: "superieur", menageId: m2.id, quartierId: q2.id, estChefMenage: true, createdAt: new Date().toISOString() },
    { id: uid(), nom: "Koné", prenom: "Sékou", sexe: "M", dateNaissance: dob(62), profession: "Artisan", situationMatrimoniale: "veuf", niveauEducation: "aucun", menageId: m2.id, quartierId: q2.id, createdAt: new Date().toISOString() },
  ];
  write(K_HAB, habs);
}
