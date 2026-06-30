import { Link } from "@tanstack/react-router";
import { Building2, Menu } from "lucide-react";
import { useState } from "react";
import { ThemeSwitcher } from "@/components/theme-switcher";
import { Button } from "@/components/ui/button";

const links = [
  { to: "/", label: "Accueil" },
  { to: "/a-propos", label: "Le village" },
  { to: "/recensement", label: "Le recensement" },
  { to: "/contact", label: "Contact" },
];

export function PublicHeader() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/85 backdrop-blur supports-[backdrop-filter]:bg-background/70">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
        <Link to="/" className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-md bg-gradient-hero text-primary-foreground shadow-card">
            <Building2 className="h-5 w-5" />
          </div>
          <div className="leading-tight">
            <div className="font-display text-lg font-semibold tracking-tight">Commune de RecVillage</div>
            <div className="text-[11px] uppercase tracking-wider text-muted-foreground">Recensement 2026</div>
          </div>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className="rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
              activeProps={{ className: "text-foreground bg-accent/60" }}
              activeOptions={{ exact: l.to === "/" }}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <ThemeSwitcher />
          <Button asChild size="sm" className="hidden sm:inline-flex">
            <Link to="/tableau-de-bord">Espace agent</Link>
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={() => setOpen((o) => !o)}
            aria-label="Menu"
          >
            <Menu className="h-5 w-5" />
          </Button>
        </div>
      </div>
      {open && (
        <div className="border-t bg-background md:hidden">
          <nav className="mx-auto flex max-w-7xl flex-col px-4 py-2">
            {links.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                onClick={() => setOpen(false)}
                className="rounded-md px-3 py-3 text-sm font-medium text-muted-foreground hover:bg-accent hover:text-accent-foreground"
              >
                {l.label}
              </Link>
            ))}
            <Link
              to="/tableau-de-bord"
              onClick={() => setOpen(false)}
              className="mt-1 rounded-md bg-primary px-3 py-3 text-center text-sm font-semibold text-primary-foreground"
            >
              Espace agent
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}

export function PublicFooter() {
  return (
    <footer className="mt-24 border-t bg-muted/30">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:px-6 md:grid-cols-4">
        <div>
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-md bg-gradient-hero text-primary-foreground">
              <Building2 className="h-4 w-4" />
            </div>
            <span className="font-display text-base font-semibold">RecVillage</span>
          </div>
          <p className="mt-3 text-sm text-muted-foreground">
            Plateforme officielle de recensement de la population et de l'habitat.
          </p>
        </div>
        <div>
          <h4 className="text-sm font-semibold">Navigation</h4>
          <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
            {links.map((l) => (
              <li key={l.to}><Link to={l.to} className="hover:text-foreground">{l.label}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="text-sm font-semibold">Administration</h4>
          <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
            <li><Link to="/tableau-de-bord" className="hover:text-foreground">Tableau de bord</Link></li>
            <li><Link to="/habitants" className="hover:text-foreground">Gestion habitants</Link></li>
            <li><Link to="/menages" className="hover:text-foreground">Ménages</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-sm font-semibold">Mairie</h4>
          <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
            <li>Place de la Mairie</li>
            <li>BP 001 — RecVillage</li>
            <li>contact@recvillage.fr</li>
          </ul>
        </div>
      </div>
      <div className="border-t">
        <div className="mx-auto max-w-7xl px-4 py-4 text-center text-xs text-muted-foreground sm:px-6">
          © {new Date().getFullYear()} Commune de RecVillage — Tous droits réservés.
        </div>
      </div>
    </footer>
  );
}
