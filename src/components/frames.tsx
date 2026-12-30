import { AVOID, FICHE, POINTS, SWATCHES } from "@/brand/copy";
import { Logo } from "@/components/logo";

function LightHead({ id, title }: { id: string; title: string }) {
  return (
    <header className="flex items-center justify-between border-b border-ink/15 pb-6 text-lg uppercase tracking-widest">
      <span>
        <strong>{id}</strong>
        {"\u00a0|\u00a0"}
        {title}
      </span>
      <span>ICC{"\u00a0\u00a0"}2023</span>
    </header>
  );
}

export function FrameCover() {
  return (
    <section className="slide justify-between bg-icc px-slide-x py-slide-y text-paper">
      <div className="flex items-center justify-between text-lg uppercase tracking-widest opacity-80">
        <span>01</span>
        <span>Étude de cas{"\u00a0|\u00a0"}2023</span>
      </div>

      <div className="flex flex-1 items-center justify-center">
        <Logo name="mark-white" className="h-logo-hero w-auto" />
      </div>

      <div className="flex items-end justify-between gap-12">
        <div className="max-w-3xl">
          <p className="mb-2 text-xl uppercase tracking-widest opacity-80">Rebranding — ICC</p>
          <h1 className="mb-6 text-6xl font-bold">Istanbul Carsi Carpentry</h1>
          <div className="mb-4 h-px w-full bg-paper/40" />
          <p className="text-xl opacity-90">
            Proposition de rebranding · Juin 2023 (Mandat freelance)
          </p>
          <p className="mt-1 text-lg opacity-80">Par Amine Bouchouit — Amingo's Graphic Works</p>
        </div>
        <p className="max-w-xs text-right text-base opacity-70">
          Réalisé via une agence de communication en Algérie
        </p>
      </div>
    </section>
  );
}

export function FrameProject() {
  return (
    <section className="slide bg-sand px-slide-x py-slide-y text-ink">
      <LightHead id="02" title="Le projet & Le mandat" />
      <div className="my-auto grid grid-cols-12 items-start gap-6">
        <div className="col-span-6 pr-12">
          <h2 className="mb-12 text-6xl font-bold leading-tight">
            De Istanbul Çarsi
            <br />à ICC Carpentry.
          </h2>
          <h3 className="mb-3 text-xl font-bold uppercase tracking-wider text-icc">• Contexte</h3>
          <p className="mb-10 text-2xl leading-relaxed text-ink/80">
            Entreprise algérienne spécialisée dans la fabrication, la production et
            l'installation de fenêtres, garde-corps, pergolas et vitrerie en aluminium et
            PVC, avec des matières premières importées de Turquie.
          </p>
          <h3 className="mb-3 text-xl font-bold uppercase tracking-wider text-icc">• Le défi</h3>
          <p className="text-2xl leading-relaxed text-ink/80">
            Moderniser l'image pour s'adresser à la fois aux particuliers et aux
            entreprises, tout en conservant un ancrage identitaire turc fort.
          </p>
        </div>
        <aside className="col-span-5 col-start-8 rounded-lg bg-ink p-14 text-paper">
          <h3 className="mb-8 border-b border-paper/20 pb-6 text-2xl font-bold uppercase tracking-widest">
            Fiche Projet
          </h3>
          <div className="space-y-7 text-xl">
            {FICHE.map(([label, value]) => (
              <div key={label}>
                <p className="text-sm uppercase tracking-wider text-paper/50">{label}</p>
                <p>{value}</p>
              </div>
            ))}
          </div>
        </aside>
      </div>
    </section>
  );
}

export function FrameIdentity() {
  return (
    <section className="slide bg-paper px-slide-x py-slide-y text-ink">
      <LightHead id="03" title="L'identité de marque" />
      <div className="my-auto grid grid-cols-12 items-center gap-6">
        <div className="col-span-6 flex justify-center">
          <Logo name="full-red" className="h-logo-id w-auto" />
        </div>
        <div className="col-span-5 col-start-8 space-y-10">
          <div>
            <h2 className="mb-3 text-4xl font-bold">Du nom à l'acronyme</h2>
            <p className="text-xl text-ink/70">
              Ancien : Istanbul Çarsi
              <br />
              Nouveau : <strong>ICC (Istanbul Carsi Carpentry)</strong> — PVC & Aluminium
            </p>
          </div>
          <div className="space-y-8 text-xl">
            {POINTS.map((point) => (
              <div key={point.n} className="flex gap-5">
                <span className="text-3xl font-bold text-icc">{point.n}</span>
                <div>
                  <h3 className="mb-1 font-bold">{point.title}</h3>
                  <p className="text-ink/75">{point.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function FrameLocks() {
  return (
    <section className="slide bg-sand px-slide-x py-slide-y text-ink">
      <LightHead id="04" title="Déclinaisons du logo" />
      <div className="my-auto grid grid-cols-12 gap-6">
        <figure className="col-span-4">
          <div className="mb-6 flex h-plate items-center justify-center rounded-lg bg-paper p-12">
            <Logo name="mark-red" className="h-logo-mark w-auto" />
          </div>
          <figcaption>
            <h3 className="mb-2 text-2xl font-bold">01. Monogramme</h3>
            <p className="text-lg text-ink/70">Petits formats, filigranes et icônes de profil.</p>
          </figcaption>
        </figure>
        <figure className="col-span-4">
          <div className="mb-6 flex h-plate items-center justify-center rounded-lg bg-paper p-12">
            <Logo name="full-red" className="h-logo-full w-auto" />
          </div>
          <figcaption>
            <h3 className="mb-2 text-2xl font-bold">02. Version complète</h3>
            <p className="text-lg text-ink/70">Supports imprimés, devis et documents officiels.</p>
          </figcaption>
        </figure>
        <figure className="col-span-4">
          <div className="mb-6 flex h-plate items-center justify-center rounded-lg bg-icc p-12">
            <Logo name="full-white" className="h-logo-full w-auto" />
          </div>
          <figcaption>
            <h3 className="mb-2 text-2xl font-bold">03. Version inversée</h3>
            <p className="text-lg text-ink/70">Signalisation, uniformes et fonds sombres ou rouges.</p>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}

export function FramePalette() {
  return (
    <section className="slide bg-paper px-slide-x py-slide-y text-ink">
      <LightHead id="05" title="Palette de couleurs" />
      <div className="my-auto">
        <div className="mb-12 grid grid-cols-12 gap-6">
          {SWATCHES.map((swatch) => (
            <div key={swatch.hex} className={swatch.span}>
              <div
                className={`flex h-swatch items-end rounded-lg p-8 font-bold ${swatch.className} ${
                  swatch.span === "col-span-2" ? "text-2xl" : "text-3xl"
                }`}
              >
                {swatch.hex}
              </div>
              <h3 className="mt-4 text-2xl font-bold">{swatch.name}</h3>
              <p className="text-lg text-ink/70">{swatch.note}</p>
            </div>
          ))}
        </div>
        <p className="border-t border-ink/10 pt-6 text-xl text-ink/80">
          <strong>Usage recommandé :</strong> 60 % Blanc / Gris chaud{"\u00a0·\u00a0"}30 % Noir
          {"\u00a0·\u00a0"}10 % Rouge
        </p>
      </div>
    </section>
  );
}

export function FrameRules() {
  return (
    <section className="slide bg-sand px-slide-x py-slide-y text-ink">
      <LightHead id="06" title="Règles d'utilisation" />
      <div className="my-auto grid grid-cols-12 items-center gap-6">
        <div className="col-span-6">
          <div className="mb-6 flex justify-center rounded-lg bg-paper p-16">
            <div className="relative border-2 border-dashed border-icc p-12">
              <span className="absolute -top-4 left-1/2 -translate-x-1/2 bg-paper px-2 font-bold text-icc">
                x
              </span>
              <Logo name="mark-red" className="h-logo-clear w-logo-clear" />
            </div>
          </div>
          <p className="text-xl text-ink/80">
            <strong>Zone de protection :</strong> x = hauteur de la lettre « I ».
          </p>
          <p className="mt-2 text-xl text-ink/80">
            <strong>Taille minimale conseillée :</strong> 35 mm (imprimé) / 120 px (écran).
          </p>
        </div>
        <div className="col-span-5 col-start-8">
          <h3 className="mb-6 text-2xl font-bold uppercase tracking-wider text-icc">À éviter</h3>
          <div className="grid grid-cols-2 gap-6">
            {AVOID.map((rule) => (
              <div
                key={rule}
                className="flex h-rule flex-col justify-between rounded-lg bg-paper p-6"
              >
                <span className="text-xl font-bold text-icc">✕</span>
                <p className="text-lg font-semibold">{rule}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Caption({ children }: { children: string }) {
  return (
    <p className="mt-4 text-sm font-medium uppercase tracking-widest text-ink/55">{children}</p>
  );
}

export function FrameApplications() {
  return (
    <section className="slide bg-paper px-slide-x py-slide-y text-ink">
      <LightHead id="07" title="Applications & Mises en situation" />
      <div className="mt-8 grid min-h-0 flex-1 grid-cols-12 gap-6">
        <div className="col-span-7 flex min-h-0 flex-col">
          <div className="flex min-h-0 flex-1 items-center bg-sand px-10">
            <div className="w-full">
              <div className="flex items-center justify-center bg-icc px-8 py-6">
                <Logo name="full-white" className="h-36 w-auto" />
              </div>
              <div className="grid grid-cols-3 gap-px bg-ink">
                {["gauche", "centre", "droite"].map((pane) => (
                  <div key={pane} className="flex h-52 flex-col bg-paper">
                    <div className="h-8 border-b border-ink/15 bg-sand" />
                    <div className="flex-1 bg-paper" />
                  </div>
                ))}
              </div>
              <div className="flex h-11 items-center justify-between bg-ink px-4 text-xs font-medium uppercase tracking-widest text-paper/75">
                <span>Showroom</span>
                <span>PVC & Aluminium</span>
              </div>
            </div>
          </div>
          <Caption>01 — Enseigne showroom · version inversée</Caption>
        </div>

        <div className="col-span-5 flex min-h-0 flex-col gap-6">
          <div className="flex min-h-0 flex-1 flex-col">
            <div className="grid min-h-0 flex-1 grid-cols-2 gap-4 bg-sand p-5">
              <article className="flex items-center justify-center bg-icc p-3">
                <Logo name="mark-white" className="h-full max-h-36 w-auto" />
              </article>
              <article className="flex flex-col justify-between bg-paper p-5">
                <div>
                  <p className="text-3xl font-bold tracking-wide">ICC</p>
                  <p className="mt-2 text-base leading-snug">Istanbul Carsi Carpentry</p>
                </div>
                <div>
                  <div className="mb-2 h-0.5 w-8 bg-icc" />
                  <p className="text-xs font-semibold uppercase tracking-widest">PVC & Aluminium</p>
                </div>
              </article>
            </div>
            <Caption>02 — Carte de visite · recto rouge / verso blanc</Caption>
          </div>

          <div className="flex min-h-0 flex-1 flex-col">
            <div className="flex min-h-0 flex-1 flex-col justify-between bg-sand">
              <div>
                <div className="h-14 bg-icc" />
                <div className="px-6">
                  <div className="-mt-7 grid h-14 w-14 place-items-center rounded-full bg-paper">
                    <Logo name="mark-red" className="h-12 w-12" />
                  </div>
                  <p className="mt-3 text-2xl font-bold leading-none">ICC</p>
                  <p className="mt-1 text-sm text-ink/70">Istanbul Carsi Carpentry</p>
                </div>
              </div>
              <p className="px-6 pb-5 text-sm text-ink/60">Menuiserie aluminium & PVC · Algérie</p>
            </div>
            <Caption>03 — Aperçu profil réseaux sociaux</Caption>
          </div>
        </div>
      </div>
    </section>
  );
}

export function FrameClose() {
  return (
    <section className="slide justify-between bg-ink px-slide-x py-slide-y text-paper">
      <div className="flex items-center justify-between text-lg uppercase tracking-widest opacity-70">
        <span>08</span>
        <span>ICC{"\u00a0\u00a0"}2023</span>
      </div>

      <h2 className="my-auto text-8xl font-bold leading-tight">
        Merci pour
        <br />
        votre attention.
      </h2>

      <div>
        <div className="mb-10 h-0.5 w-full bg-icc" />
        <div className="flex items-end justify-between">
          <div>
            <p className="text-3xl font-bold tracking-wide">AMINE BOUCHOUIT</p>
            <p className="mb-4 text-xl text-paper/75">Amingo's Graphic Works</p>
            <p className="text-lg text-paper/60">
              [Courriel]{"\u00a0·\u00a0"}[Portfolio / Behance]{"\u00a0·\u00a0"}[LinkedIn]
            </p>
            <p className="text-lg text-paper/60">Ottawa, ON — Canada</p>
          </div>
          <Logo name="mark-white" className="h-logo-end w-auto" />
        </div>
      </div>
    </section>
  );
}

export const FRAME_VIEWS = [
  FrameCover,
  FrameProject,
  FrameIdentity,
  FrameLocks,
  FramePalette,
  FrameRules,
  FrameApplications,
  FrameClose,
] as const;
