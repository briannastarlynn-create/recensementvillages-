import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export type ThemeName = "azur" | "terre" | "emeraude" | "sable";

export const THEMES: { id: ThemeName; nom: string; description: string; swatch: string[] }[] = [
  { id: "azur", nom: "Institutionnel Azur", description: "Officiel et administratif", swatch: ["#1e3a5f", "#3b6fa0", "#e8edf3", "#0f1b3d"] },
  { id: "terre", nom: "Terre & Sauge", description: "Chaleureux et communautaire", swatch: ["#c4654a", "#e8a87c", "#87a878", "#4a6741"] },
  { id: "emeraude", nom: "Émeraude Prestige", description: "Autorité et tradition", swatch: ["#064e3b", "#0d7a5f", "#c9a84c", "#f5f0e0"] },
  { id: "sable", nom: "Sable Minimaliste", description: "Moderne et épuré", swatch: ["#8b7355", "#c9b99a", "#f0ebe3", "#faf8f5"] },
];

interface ThemeCtx {
  theme: ThemeName;
  setTheme: (t: ThemeName) => void;
}
const Ctx = createContext<ThemeCtx>({ theme: "azur", setTheme: () => {} });

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<ThemeName>("azur");

  useEffect(() => {
    const stored = (typeof window !== "undefined" && (localStorage.getItem("rv_theme") as ThemeName)) || "azur";
    setThemeState(stored);
    document.documentElement.setAttribute("data-theme", stored);
  }, []);

  const setTheme = (t: ThemeName) => {
    setThemeState(t);
    document.documentElement.setAttribute("data-theme", t);
    localStorage.setItem("rv_theme", t);
  };

  return <Ctx.Provider value={{ theme, setTheme }}>{children}</Ctx.Provider>;
}

export const useTheme = () => useContext(Ctx);
