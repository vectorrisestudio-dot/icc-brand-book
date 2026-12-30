import { AVOID, FICHE, FRAMES, POINTS, SWATCHES } from "@/brand/copy";
import { Logo } from "@/components/logo";

export function Reading() {
  return (
    <div className="md:hidden">
      <header className="sticky top-0 z-20 flex h-14 items-center justify-between bg-ink px-4 text-paper">
        <p className="text-sm font-semibold tracking-widest">ICC</p>
        <p className="text-xs uppercase tracking-widest text-paper/60">Brand Book · 2023</p>
      </header>

      <nav className="sticky top-14 z-20 flex gap-2 overflow-x-auto bg-ink px-4 pb-3" aria-label="Planches">
        {FRAMES.map((frame) => (
          <a
            key={frame.id}
            href={`#planche-${frame.id}`}
            className="inline-flex h-11 shrink-0 items-center rounded-full border border-paper/20 px-4 text-sm text-paper"
          >
            {frame.id}
            <span className="ml-2 text-paper/55">{frame.label}</span>
          </a>
        ))}
      </nav>

      <section id="planche-01" className="flex min-h-[calc(100svh-6.75rem)] scroll-mt-28 flex-col bg-icc px-6 py-8 text-paper">
        <p className="text-xs uppercase tracking-widest text-paper/70">01 · Étude de cas · 2023</p>
        <div className="flex flex-1 items-center justify-center py-8">
          <Logo name="mark-white" className="h-52 w-auto" />
        </div>
        <p className="text-sm uppercase tracking-widest text-paper/75">Rebranding — ICC</p>
        <h1 className="mt-2 text-4xl font-bold leading-tight">Istanbul Carsi Carpentry</h1>
        <div className="my-4 h-px w-full bg-paper/40" />
        <p className="text-base text-paper/90">
          Proposition de rebranding · Juin 2023 (Mandat freelance)
        </p>
        <p className="mt-1 text-sm text-paper/75">Par Amine Bouchouit — Amingo's Graphic Works</p>
        <p className="mt-6 text-sm text-paper/65">Réalisé via une agence de communication en Algérie</p>
      </section>

      <section id="planche-02" className="scroll-mt-28 bg-sand px-6 py-12 text-ink">
        <p className="text-xs font-semibold uppercase tracking-widest text-ink/50">02 · Le projet & le mandat</p>
        <h2 className="mt-3 text-4xl font-bold leading-tight">
          De Istanbul Çarsi à ICC Carpentry.
        </h2>
        <h3 className="mt-8 text-sm font-bold uppercase tracking-wider text-icc">• Contexte</h3>
        <p className="mt-2 text-base leading-relaxed text-ink/80">
          Entreprise algérienne spécialisée dans la fabrication, la production et l'installation
          de fenêtres, garde-corps, pergolas et vitrerie en aluminium et PVC, avec des matières
          premières importées de Turquie.
        </p>
        <h3 className="mt-6 text-sm font-bold uppercase tracking-wider text-icc">• Le défi</h3>
        <p className="mt-2 text-base leading-relaxed text-ink/80">
          Moderniser l'image pour s'adresser à la fois aux particuliers et aux entreprises, tout
          en conservant un ancrage identitaire turc fort.
        </p>
        <dl className="mt-8 space-y-4 bg-ink p-6 text-paper">
          {FICHE.map(([label, value]) => (
            <div key={label}>
              <dt className="text-xs uppercase tracking-wider text-paper/50">{label}</dt>
              <dd className="text-base">{value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section id="planche-03" className="scroll-mt-28 bg-paper px-6 py-12 text-ink">
        <p className="text-xs font-semibold uppercase tracking-widest text-ink/50">03 · L'identité de marque</p>
        <div className="my-6 flex justify-center">
          <Logo name="full-red" className="h-64 w-auto" />
        </div>
        <h2 className="text-3xl font-bold">Du nom à l'acronyme</h2>
        <p className="mt-2 text-base leading-relaxed text-ink/70">
          Ancien : Istanbul Çarsi
          <br />
          Nouveau : <strong>ICC (Istanbul Carsi Carpentry)</strong> — PVC & Aluminium
        </p>
        <ol className="mt-8 space-y-6">
          {POINTS.map((point) => (
            <li key={point.n}>
              <p className="text-sm font-bold text-icc">{point.n}</p>
              <h3 className="font-bold">{point.title}</h3>
              <p className="text-base text-ink/75">{point.body}</p>
            </li>
          ))}
        </ol>
      </section>

      <section id="planche-04" className="scroll-mt-28 space-y-4 bg-sand px-6 py-12 text-ink">
        <p className="text-xs font-semibold uppercase tracking-widest text-ink/50">04 · Déclinaisons du logo</p>
        <article className="bg-paper p-6">
          <Logo name="mark-red" className="mx-auto h-40 w-auto" />
          <h3 className="mt-4 text-xl font-bold">01. Monogramme</h3>
          <p className="text-sm text-ink/70">Petits formats, filigranes et icônes de profil.</p>
        </article>
        <article className="bg-paper p-6">
          <Logo name="full-red" className="mx-auto h-44 w-auto" />
          <h3 className="mt-4 text-xl font-bold">02. Version complète</h3>
          <p className="text-sm text-ink/70">Supports imprimés, devis et documents officiels.</p>
        </article>
        <article className="bg-icc p-6">
          <Logo name="full-white" className="mx-auto h-44 w-auto" />
          <h3 className="mt-4 text-xl font-bold text-paper">03. Version inversée</h3>
          <p className="text-sm text-paper/75">Signalisation, uniformes et fonds sombres ou rouges.</p>
        </article>
      </section>

      <section id="planche-05" className="scroll-mt-28 bg-paper px-6 py-12 text-ink">
        <p className="text-xs font-semibold uppercase tracking-widest text-ink/50">05 · Palette de couleurs</p>
        <div className="mt-6 grid grid-cols-2 gap-3">
          {SWATCHES.map((swatch) => (
            <article key={swatch.hex}>
              <div className={`flex h-28 items-end p-3 text-sm font-bold ${swatch.className}`}>
                {swatch.hex}
              </div>
              <h3 className="mt-2 text-sm font-bold">{swatch.name}</h3>
              <p className="text-xs text-ink/70">{swatch.note}</p>
            </article>
          ))}
        </div>
        <p className="mt-6 border-t border-ink/10 pt-4 text-sm leading-relaxed text-ink/80">
          <strong>Usage recommandé :</strong> 60 % Blanc / Gris chaud · 30 % Noir · 10 % Rouge
        </p>
      </section>

      <section id="planche-06" className="scroll-mt-28 bg-sand px-6 py-12 text-ink">
        <p className="text-xs font-semibold uppercase tracking-widest text-ink/50">06 · Règles d'utilisation</p>
        <div className="mt-6 flex justify-center bg-paper p-8">
          <div className="relative border-2 border-dashed border-icc p-6">
            <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-paper px-1 text-sm font-bold text-icc">
              x
            </span>
            <Logo name="mark-red" className="h-28 w-28" />
          </div>
        </div>
        <p className="mt-4 text-sm leading-relaxed">
          <strong>Zone de protection :</strong> x = hauteur de la lettre « I ».
        </p>
        <p className="mt-2 text-sm leading-relaxed">
          <strong>Taille minimale conseillée :</strong> 35 mm (imprimé) / 120 px (écran).
        </p>
        <h3 className="mt-8 text-sm font-bold uppercase tracking-wider text-icc">À éviter</h3>
        <ul className="mt-3 space-y-3">
          {AVOID.map((rule) => (
            <li key={rule} className="flex gap-3 bg-paper p-4 text-sm font-semibold">
              <span className="text-icc">✕</span>
              {rule}
            </li>
          ))}
        </ul>
      </section>

      <section id="planche-07" className="scroll-mt-28 space-y-4 bg-paper px-6 py-12 text-ink">
        <p className="text-xs font-semibold uppercase tracking-widest text-ink/50">
          07 · Applications & mises en situation
        </p>
        <article>
          <div className="bg-sand px-4 pb-4 pt-8">
            <div className="bg-icc px-4 py-4">
              <Logo name="full-white" className="mx-auto h-24 w-auto" />
            </div>
            <div className="grid grid-cols-3 gap-2 bg-ink p-2">
              <div className="h-16 bg-paper" />
              <div className="h-16 bg-paper" />
              <div className="h-16 bg-paper" />
            </div>
          </div>
          <p className="mt-2 text-xs uppercase tracking-widest text-ink/55">01 — Enseigne showroom</p>
        </article>
        <article className="grid grid-cols-2 gap-3 bg-sand p-4">
          <div className="flex items-center justify-center bg-icc py-4">
            <Logo name="mark-white" className="h-20 w-auto" />
          </div>
          <div className="flex flex-col justify-between bg-paper p-3">
            <p className="text-lg font-bold">ICC</p>
            <p className="text-xs uppercase tracking-widest text-icc">PVC & Aluminium</p>
          </div>
        </article>
        <p className="-mt-2 text-xs uppercase tracking-widest text-ink/55">
          02 — Carte de visite · recto rouge / verso blanc
        </p>
        <article className="bg-sand">
          <div className="h-12 bg-icc" />
          <div className="px-4 pb-4">
            <div className="-mt-6 grid h-14 w-14 place-items-center rounded-full bg-paper">
              <Logo name="mark-red" className="h-12 w-12" />
            </div>
            <p className="mt-2 font-bold">ICC</p>
            <p className="text-sm text-ink/70">Istanbul Carsi Carpentry</p>
          </div>
        </article>
        <p className="-mt-2 text-xs uppercase tracking-widest text-ink/55">03 — Profil réseaux sociaux</p>
      </section>

      <section id="planche-08" className="scroll-mt-28 bg-ink px-6 py-14 text-paper">
        <p className="text-xs uppercase tracking-widest text-paper/50">08 · ICC 2023</p>
        <h2 className="mt-4 text-5xl font-bold leading-tight">
          Merci pour
          <br />
          votre attention.
        </h2>
        <div className="my-8 h-0.5 w-full bg-icc" />
        <p className="text-xl font-bold tracking-wide">AMINE BOUCHOUIT</p>
        <p className="text-paper/75">Amingo's Graphic Works</p>
        <p className="mt-4 text-sm text-paper/60">
          [Courriel] · [Portfolio / Behance] · [LinkedIn]
        </p>
        <p className="text-sm text-paper/60">Ottawa, ON — Canada</p>
        <Logo name="mark-white" className="mt-8 h-24 w-auto" />
      </section>
    </div>
  );
}
