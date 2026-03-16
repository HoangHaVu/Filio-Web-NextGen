# Filio — DNA
<!-- Antigravity Project DNA — Zuletzt aktualisiert: 2026-03-11 -->

═══════════════════════════════════════════════════════
## BEREICH 1: PROJEKT-BRIEF
═══════════════════════════════════════════════════════

### Produkt-Vision
Filio ist eine KI-gestützte Dokumenten-App, die Dokumente automatisch erkennt,
benennt, klassifiziert und in die richtige Ordnerstruktur ablegt.

Kernphilosophie:
> "Deine Dateien bleiben wo sie sind – bei dir. Filio liest nur mit."

Filio speichert KEINE Dateien. Nur ein intelligenter Index, der weiß wo alles
liegt. Dateien bleiben beim User – lokal oder in seiner Cloud.

### Problem das Filio löst
- Unstrukturierte digitale Dokumente (PDFs, Scans, Fotos)
- Zeitverlust durch manuelles Sortieren
- Falsche oder uneinheitliche Dateinamen
- Chaos in Ordnerstrukturen
- Kündigungsfristen die verpasst werden
- Belege suchen wenn der Steuerberater fragt
- Medienbrüche: Papier → Scan → Chaos

### Zielgruppen
1. Privatpersonen    → persönliche Dokumentenverwaltung
2. Freelancer        → Belege, Rechnungen, Steuer
3. KMU / Teams       → gemeinsame Dokumentenprozesse
4. Steuerkanzleien   → Mandantenverwaltung (Enterprise)

### Abo-Modell (Übersicht)
| Paket     | Preis           | Zielgruppe              |
|-----------|-----------------|-------------------------|
| Free      | 0€              | Schnell testen          |
| Personal  | 9€/Monat        | Privatperson            |
| Starter   | 39€/Monat       | Freelancer              |
| Pro       | 149€ + 490€ Setup | KMU / Teams           |
| Enterprise | 499€ + 1.990€  | Steuerkanzleien         |

### Wichtige Prinzipien
- Filio speichert KEINE Dateien – nur Index
- DSGVO-konform, EU-Hosting
- Keine Steuerberatung – nur Dokumentenverwaltung
- Disclaimer immer sichtbar im Steuer-Bereich
- Stripe immer Testmodus bis explizite Freigabe
- Feature-Locks gegen Supabase user.role prüfen
- IMAP Passwörter AES-256 verschlüsselt
- API Keys nur als Hash in DB speichern
- Embeddings nur server-side generieren

### Bereits gebaute Features (✅)
- Öffentlicher Auftritt (Landingpage, Features, Solutions, Pricing, About)
- Grundlegende UI-Architektur + Design System (Tailwind v4)
- Responsive Navigation + Layout
- Dokument-Map System (Architektur-Dokumentation)

### Noch zu bauen (Priorisiert)
1. Dokument-Upload (PDF, JPG, PNG, TIFF, HEIC)
2. Claude Vision Analyse
3. Automatische Ablage + Ordnerstruktur
4. Dashboard (Statistiken, Kategorien)
5. KI-Chat Assistent (Basis)
6. Buchhaltungs-Export (DATEV, Lexoffice, sevDesk)
7. Steuer-Tag System + Steuerberater-Export
8. Auth (Supabase) + Stripe Abo-System
9. Admin-Bereich
10. Onboarding Wizard
11. Empty States
12. Öffentliche Pricing + Landing Page
13. Dokument-Index + pgvector Embeddings
14. Semantische Suche
15. KI-Chat mit Index-Anbindung
16. Duplikat-Erkennung
17. Vertrags-Tracking
18. Zahlungsstatus-System
19. E-Mail Auto-Import (Upload-Adresse + IMAP)
20. Erweiterte Chat-Analytics
21. Regel-Engine
22. Freigabe-Workflow
23. Anomalie-Erkennung
24. API + Webhooks
25. Mehrmandantenfähigkeit / Workspaces

═══════════════════════════════════════════════════════
## BEREICH 2: TECH-STACK
═══════════════════════════════════════════════════════

<!-- Wird von Antigravity/Cursor befüllt nach step-add-techstack.md -->

### Frontend
- **Framework**: React 19 + Vite 7 (High Performance)
- **Styling**: Tailwind CSS v4 (Native Modern Styling)
- **Language**: TypeScript (Type-Safe Engineering)
- **Package Manager**: npm

### Infrastructure
- **Deployment**: Vite Build (optimierte Static Assets)
- **Dateistruktur**: 
  - `src/components/layout/` (Navigation, Footer, Layout)
  - `src/components/ui/` (Wiederverwendbare Button, Cards)
  - `src/pages/` (Modulare Seiten-Komponenten)
  - `src/data/` (Entkoppelte Mock-Daten)
- **Konventionen**: 
  - **PascalCase**: Alle React-Komponenten
  - **kebab-case**: Alle Ordnernamen
  - **Modulare UI**: Trennung von Logic und View
- **Scripts**: 
  - `npm run dev`: Lokale Entwicklung
  - `npm run build`: Produktion-Build (inkl. Typ-Check)
  - `npm run preview`: Build-Ergebnis lokal prüfen

### Backend (Geplant)
- Framework: (Noch zu spezifizieren / Potentiell Python FastAPI / Supabase)

### AI Core
- Provider: Claude Vision API
- Vision: Dokumentenanalyse (PDF/Scans)
- Index: pgvector + Supabase RAG

### Resources
- GitHub Repo: Initialisiert
- Vercel URL: (in Bearbeitung)

<!-- Detaillierte Konfiguration, Versionen, Befehle → folgt in Schritt 3 -->

═══════════════════════════════════════════════════════
## BEREICH 3: SEITEN-BAUM
═══════════════════════════════════════════════════════

Homepage                          → docs/maps/map-homepage.md
  ├── Hero
  ├── Features Overview
  ├── Product Showcase
  ├── Testimonials
  └── Pricing Preview

Features                          → docs/maps/map-features.md
  ├── Features Hero
  ├── Main Features Grid
  └── Integration Showcase

Solutions                         → docs/maps/map-solutions.md
  ├── Solutions Hero
  ├── Categories Grid
  ├── Details Sections
  └── DATEV Comparison

Pricing                           → docs/maps/map-pricing.md
  ├── Pricing Hero
  ├── Pricing Cards Grid
  └── Comparison Table

About                             → docs/maps/map-about.md
  ├── About Hero
  ├── Story Section
  ├── Values Grid
  └── Team Section

Layout + geteilte UI              → docs/maps/map-layout.md
                                  → docs/maps/map-ui-shared.md
Navigation                        → docs/maps/map-navigation.md
