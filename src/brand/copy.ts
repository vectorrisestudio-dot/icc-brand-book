export const FRAMES = [
  { id: "01", label: "Couverture" },
  { id: "02", label: "Le projet" },
  { id: "03", label: "Identité" },
  { id: "04", label: "Déclinaisons" },
  { id: "05", label: "Couleurs" },
  { id: "06", label: "Règles" },
  { id: "07", label: "Applications" },
  { id: "08", label: "Contact" },
] as const;

export const POINTS = [
  {
    n: "01.",
    title: "La silhouette d'Istanbul",
    body: "Rappel de l'origine des matières premières et du savoir-faire turc.",
  },
  {
    n: "02.",
    title: "Le Bosphore",
    body: "Évoque le lien, le dynamisme et la fluidité des réalisations.",
  },
  {
    n: "03.",
    title: "L'étoile & le cercle",
    body: "Ancrage identitaire fort dans une structure rigoureuse et équilibrée.",
  },
] as const;

export const FICHE = [
  ["Client", "Menuiserie PVC & Aluminium (Algérie)"],
  ["Date", "Juin 2023"],
  ["Rôle", "Identité visuelle & Rebranding (Freelance)"],
  ["Cible", "Particuliers & Professionnels"],
  ["Statut", "Proposition livrée (sans suivi post-envoi)"],
] as const;

export const AVOID = [
  "Ne pas étirer ni déformer",
  "Ne pas poser le rouge sur fond noir",
  "Ne pas modifier les couleurs",
  "Éviter les fonds sans contraste",
] as const;

export const SWATCHES = [
  {
    hex: "#AD0707",
    name: "Primaire — Rouge",
    note: "Énergie, identité, ancrage turc.",
    className: "bg-icc text-paper",
    span: "col-span-4",
  },
  {
    hex: "#000000",
    name: "Secondaire — Noir",
    note: "Sobriété, solidité, haut de gamme.",
    className: "bg-ink text-paper",
    span: "col-span-4",
  },
  {
    hex: "#E8E8E2",
    name: "Neutre",
    note: "Modernité & lecture.",
    className: "bg-sand text-ink",
    span: "col-span-2",
  },
  {
    hex: "#FFFFFF",
    name: "Fond / Espace",
    note: "Clarté & équilibre.",
    className: "border-2 border-ink/20 bg-paper text-ink",
    span: "col-span-2",
  },
] as const;
