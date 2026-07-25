import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import avatar from "@/assets/photo_2026-07-22_13-43-49.jpg";

export const Route = createFileRoute("/")({
  component: Portfolio,
});

/* -------------------- Data -------------------- */

const NAV = [
  { href: "#about", label: "À propos" },
  { href: "#skills", label: "Stack" },
  { href: "#projects", label: "Projets" },
  { href: "#experience", label: "Parcours" },
  { href: "#services", label: "Services" },
  { href: "#contact", label: "Contact" },
];

const STATS = [
  { num: "3+", label: "Projets réalisés" },
  { num: "10+", label: "Technologies" },
  { num: "3", label: "Années de formation" },
  { num: "100%", label: "Engagement" },
];

const SKILLS = [
  {
    label: "Développement web",
    title: "Interface & Web",
    items: ["HTML5", "CSS3", "PHP", "React.js", "Spring Boot", "Tailwind CSS"],
  },
  {
    label: "Développement mobile",
    title: "Applications multi-plateformes",
    items: ["Flutter", "Responsive"],
  },
  {
    label: "Programmation",
    title: "Langages",
    items: ["Java", "Python", "PHP", "JavaScript"],
  },
  {
    label: "Données & Modélisation",
    title: "Bases de données",
    items: ["MySQL", "Supabase (PostgreSQL)", "Merise (MCD/MLD)", "UML", "API REST"],
  },
  {
    label: "Outils & DevOps",
    title: "Workflow",
    items: ["VS Code", "IntelliJ IDEA", "Git", "GitHub", "Docker"],
  },
  {
    label: "Design & Langues",
    title: "UI/UX & Communication",
    items: ["Figma", "Canva", "🇫🇷 Français — Courant", "🇬🇧 Anglais — Débutant"],
  },
];

const PROJECTS = [
  {
    name: "PharmaCi — Disponibilité & Réservation",
    type: "HealthTech · Web App",
    desc: "Plateforme dédiée aux pharmacies de Côte d'Ivoire : consultation en temps réel des disponibilités de médicaments et réservation en ligne pour les patients.",
    tags: ["React", "Spring Boot", "MySQL", "Tailwind"],
    status: "En cours",
    href: "https://github.com/HAYEKCODING/pharma-projrct",
    featured: true,
  },
  {
    name: "Chic Ivoire — Mode Féminine Ivoirienne",
    type: "E-Commerce · Mode",
    desc: "Boutique e-commerce dédiée à la mode féminine ivoirienne : catalogue, panier, gestion de commandes et intégration paiement adaptée au marché local.",
    tags: ["Next.js", "Tailwind", "MySQL"],
    status: "Livré",
    href: "https://github.com/HAYEKCODING/chic-ivoire",
  },
  {
    name: "Plateforme de gestion scolaire",
    type: "SaaS · Éducation",
    desc: "Solution moderne de gestion scolaire pensée pour une expérience fluide et intuitive : élèves, enseignants, notes, emplois du temps et communication interne.",
    tags: ["React", "Spring Boot", "PostgreSQL"],
    status: "En cours",
    href: "https://github.com/HAYEKCODING",
  },
  {
    name: "Applications backend — Synelia",
    type: "Backend · Applications métier",
    desc: "Contributions au sein de l'équipe backend de Synelia Group Africa : développement de fonctionnalités, correction de bugs et maintenance évolutive d'applications web métiers.",
    tags: ["Java", "Spring Boot", "MySQL", "Git", "REST"],
    status: "Expérience pro",
    href: "https://github.com/HAYEKCODING",
  },
];

const EXPERIENCE = [
  {
    date: "Avril — Juin 2025",
    role: "Stagiaire Développeur",
    org: "ONG Amour Divin",
    desc: "Stage réalisé au sein de l'organisation AMOUR DIVIN, où j'ai développé le projet PharmaCI pour améliorer la disponibilité et la réservation de médicaments. Collaboration étroite avec l'équipe pour concevoir une solution HealthTech pertinente pour les pharmacies locales.",
    tags: ["HealthTech", "PharmaCI", "React", "Spring Boot"],
  },
  {
    date: "Août — Oct. 2025",
    role: "Stagiaire — Équipe Backend",
    org: "Synelia Group Africa",
    desc: "Participation au développement et à la maintenance d'applications web métiers en collaboration avec l'équipe backend. Amélioration des performances, correction de bugs et maintenance évolutive.",
    tags: ["Java", "Spring Boot", "MySQL", "Git", "Backend"],
  },
  {
    date: "2024 — présent",
    role: "Développeur d'applications — projets personnels",
    org: "Freelance & apprentissage",
    desc: "Conception et développement d'applications web et mobiles : PharmaCi, Chic Ivoire, plateforme de gestion scolaire. Modélisation Merise/UML, API REST, intégration base de données.",
    tags: ["React", "Flutter", "PHP", "Spring Boot"],
  },
  {
    date: "2024 — 2025",
    role: "Membre du bureau exécutif",
    org: "HETEC Bouaké · Réseau des Jeunes Dynamiques",
    desc: "Adjoint du secrétaire de l'urbanisation du Réseau des Jeunes Dynamiques de Bouaké. Engagement associatif, coordination et communication.",
    tags: ["Leadership", "Communication"],
  },
];

const EDUCATION = [
  {
    date: "2025 — 2026",
    role: "Licence en Informatique Décisionnelle",
    org: "HETEC — Côte d'Ivoire",
    desc: "Business Intelligence, exploitation et valorisation des données, outils décisionnels (Power BI), conception de systèmes d'information orientés pilotage.",
    tags: ["Power BI", "SQL", "Data", "POO", "UML"],
  },
  {
    date: "2024 — 2025",
    role: "Licence 2 / BTS Développeur d'Applications",
    org: "HETEC — Côte d'Ivoire",
    desc: "Développement web (PHP/JS), bases de données sécurisées, modélisation Merise (MCD/MLD), conception de systèmes d'information et méthodes agiles.",
    tags: ["PHP", "MySQL", "Merise"],
  },
  {
    date: "2023 — 2024",
    role: "Licence 1 MIAGE",
    org: "Université Polytechnique de Bingerville",
    desc: "Fondamentaux : algorithmique, programmation orientée objet (Java/Python), conception web, normalisation SQL et bases de la gestion de projet.",
    tags: ["Java", "Python", "SQL", "Algo"],
  },
];

const SERVICES = [
  {
    title: "Sites web professionnels",
    desc: "Landing pages, portfolios, sites vitrine avec design premium et performances optimisées.",
  },
  {
    title: "Applications métier",
    desc: "Systèmes de gestion, dashboards admin, outils internes sur mesure pour les PME.",
  },
  {
    title: "APIs REST",
    desc: "Conception et développement d'APIs sécurisées, documentées et scalables.",
  },
  {
    title: "Plateformes E-learning",
    desc: "LMS complets avec gestion des cours, étudiants, paiements et certifications.",
  },
  {
    title: "E-Commerce",
    desc: "Boutiques en ligne avec catalogue, panier, paiement Mobile Money / intégration CI.",
  },
  {
    title: "Apps d'entreprise",
    desc: "ERP léger, gestion RH, comptabilité, facturation adaptés au marché africain.",
  },
];

/* -------------------- Component -------------------- */

function Portfolio() {
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [activeFilter, setActiveFilter] = useState("Tous");
  const revealRefs = useRef<Array<HTMLElement | null>>([]);
  const portraitRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    let raf = 0;
    let lastY = -1;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        const y = window.scrollY;
        if (y !== lastY) {
          lastY = y;
          setScrolled(y > 20);
          const h = document.documentElement.scrollHeight - window.innerHeight;
          setProgress(h > 0 ? Math.min(100, (y / h) * 100) : 0);
        }
        raf = 0;
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("reveal-in");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -40px 0px" },
    );
    revealRefs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  // Subtle 3D parallax on portrait — disabled on touch devices
  useEffect(() => {
    const el = portraitRef.current;
    if (!el || window.matchMedia("(pointer: coarse)").matches) return;
    const onMove = (ev: MouseEvent) => {
      const r = el.getBoundingClientRect();
      const x = (ev.clientX - r.left) / r.width - 0.5;
      const y = (ev.clientY - r.top) / r.height - 0.5;
      el.style.transform = `perspective(1000px) rotateX(${(-y * 4).toFixed(2)}deg) rotateY(${(x * 5).toFixed(2)}deg)`;
    };
    const onLeave = () => {
      el.style.transform = "perspective(1000px) rotateX(0) rotateY(0)";
    };
    el.addEventListener("mousemove", onMove);
    el.addEventListener("mouseleave", onLeave);
    return () => {
      el.removeEventListener("mousemove", onMove);
      el.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  const setRef = (i: number) => (el: HTMLElement | null) => {
    revealRefs.current[i] = el;
  };

  const filters = ["Tous", "Web", "E-commerce", "SaaS", "HealthTech"];
  const filteredProjects = PROJECTS.filter((p) => {
    if (activeFilter === "Tous") return true;
    if (activeFilter === "HealthTech") return p.type.includes("HealthTech");
    if (activeFilter === "E-commerce") return p.type.includes("E-Commerce");
    if (activeFilter === "SaaS") return p.type.includes("SaaS");
    if (activeFilter === "Web") return true;
    return true;
  });

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Scroll progress */}
      <div
        aria-hidden
        className="fixed top-0 left-0 right-0 h-[2px] z-[60] origin-left"
        style={{
          transform: `scaleX(${progress / 100})`,
          background: "linear-gradient(90deg, var(--brand), var(--gold))",
          transition: "transform 0.1s linear",
        }}
      />
      {/* NAV */}
      <nav
        className={`sticky top-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-background/85 backdrop-blur-xl border-b border-hairline"
            : "bg-transparent border-b border-transparent"
        }`}
      >
        <div className="max-w-6xl mx-auto flex items-center justify-between h-16 px-6 lg:px-10">
          <a href="#home" className="flex items-center gap-3 text-sm font-medium tracking-tight">
            <span className="w-1.5 h-1.5 rounded-full bg-brand shadow-[0_0_0_4px_var(--brand-soft)]" />
            <span className="font-display text-lg">Mohamed Diabagaté</span>
          </a>
          <ul className="hidden md:flex items-center gap-1">
            {NAV.map((n) => (
              <li key={n.href}>
                <a
                  href={n.href}
                  className="px-3 py-2 text-[13px] text-ink-soft hover:text-ink transition-colors"
                >
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-3">
            <span className="hidden sm:inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-widest text-success">
              <span className="relative flex h-1.5 w-1.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-success opacity-75" />
                <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-success" />
              </span>
              Disponible
            </span>
            <a
              href="#contact"
              className="hidden sm:inline-flex items-center gap-1.5 text-[13px] font-medium px-4 py-2 rounded-md bg-ink text-ivory hover:bg-ink/90 transition-colors"
            >
              Me contacter →
            </a>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <header id="home" className="relative overflow-hidden grain-bg">
        {/* Floating gradient blobs */}
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-0">
          <div
            className="animate-float-blob absolute -top-32 -left-24 w-[520px] h-[520px] rounded-full opacity-40 blur-3xl"
            style={{
              background:
                "radial-gradient(circle at 30% 30%, oklch(0.78 0.14 250 / 0.55), transparent 60%)",
            }}
          />
          <div
            className="animate-float-blob-slow absolute top-40 -right-32 w-[560px] h-[560px] rounded-full opacity-40 blur-3xl"
            style={{
              background:
                "radial-gradient(circle at 60% 40%, oklch(0.85 0.12 80 / 0.5), transparent 60%)",
            }}
          />
          <div
            className="animate-float-blob absolute bottom-0 left-1/3 w-[420px] h-[420px] rounded-full opacity-30 blur-3xl"
            style={{
              background: "radial-gradient(circle, oklch(0.9 0.09 155 / 0.4), transparent 60%)",
              animationDelay: "-6s",
            }}
          />
        </div>

        <div className="relative max-w-6xl mx-auto px-6 lg:px-10 pt-16 lg:pt-28 pb-20 lg:pb-32 grid lg:grid-cols-[1.35fr_1fr] gap-16 items-center">
          <div>
            <div
              className="flex items-center gap-3 mb-8 reveal reveal-in"
              style={{ transitionDelay: "0.05s" }}
            >
              <span className="w-8 h-px bg-brand" />
              <span className="text-kicker">Full Stack Developer · Bouaké, CI</span>
              <span className="ml-1 inline-flex h-2 w-2 rounded-full bg-brand animate-pulse-ring" />
            </div>
            <h1
              className="text-display text-[clamp(3rem,7vw,6rem)] leading-[0.95] mb-8 reveal reveal-in"
              style={{ transitionDelay: "0.1s" }}
            >
              Al Hadj Mouhammad Al Hamine
              <br />
              <span className="italic shimmer-brand">Diabagaté.</span>
            </h1>
            <p className="text-xl lg:text-2xl text-ink-soft font-light leading-relaxed max-w-xl mb-6">
              Software Engineer & Application Developer.
            </p>
            <p className="text-[15px] text-ink-soft leading-relaxed max-w-xl mb-10">
              Je conçois des applications modernes, performantes et évolutives — en transformant des
              idées complexes en solutions numériques fiables et scalables pour les entreprises et
              startups africaines.
            </p>

            <div className="flex flex-wrap items-center gap-3 mb-10">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-md bg-ink text-ivory text-sm font-medium hover:bg-ink/90 transition-all hover:-translate-y-0.5"
              >
                Voir mes projets
                <span className="opacity-60">→</span>
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-md border border-hairline bg-card text-ink text-sm font-medium hover:border-ink-soft transition-all"
              >
                Prendre contact
              </a>
              <a
                href="https://github.com/HAYEKCODING"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-4 py-3 text-sm text-ink-soft hover:text-ink transition-colors"
              >
                GitHub ↗
              </a>
              <a
                href="https://www.linkedin.com/in/al-hadj-mouhammad-al-hamine-sotigui-diabagate-9b9443406"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-4 py-3 text-sm text-ink-soft hover:text-ink transition-colors"
              >
                LinkedIn ↗
              </a>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 max-w-xl">
              {STATS.map((s, i) => (
                <div
                  key={s.label}
                  className="border-l border-hairline pl-4 reveal reveal-in"
                  style={{ transitionDelay: `${0.35 + i * 0.08}s` }}
                >
                  <div className="text-display text-3xl text-ink mb-1">
                    <Counter value={s.num} />
                  </div>
                  <div className="text-[11px] uppercase tracking-widest text-ink-soft font-mono">
                    {s.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Portrait */}
          <div
            className="relative mx-auto lg:ml-auto w-full max-w-sm reveal reveal-in"
            style={{ transitionDelay: "0.3s" }}
          >
            <div
              aria-hidden
              className="animate-spin-slow absolute -inset-8 rounded-full opacity-30"
              style={{
                background:
                  "conic-gradient(from 0deg, transparent, var(--brand), transparent 40%, var(--gold), transparent 80%)",
                mask: "radial-gradient(circle, transparent 55%, black 56%, black 60%, transparent 61%)",
                WebkitMask:
                  "radial-gradient(circle, transparent 55%, black 56%, black 60%, transparent 61%)",
              }}
            />
            <div className="absolute -inset-4 border border-hairline rounded-2xl -rotate-2" />
            <div className="absolute -inset-2 border border-brand/20 rounded-2xl rotate-1" />
            <div
              ref={portraitRef}
              className="relative aspect-[4/5] rounded-2xl overflow-hidden bg-parchment shadow-lift transition-transform duration-300"
            >
              <img
                src={avatar}
                alt="Portrait de Mohamed Diabagaté"
                className="w-full h-full object-cover"
                width={1024}
                height={1280}
                loading="eager"
                decoding="async"
              />
              <div className="absolute inset-0 ring-1 ring-inset ring-ink/5 rounded-2xl" />
              <div
                aria-hidden
                className="absolute inset-0 opacity-50 mix-blend-overlay"
                style={{
                  background:
                    "linear-gradient(135deg, transparent 45%, oklch(0.85 0.12 250 / 0.25) 100%)",
                }}
              />
            </div>
            <div className="absolute -bottom-4 -left-4 bg-card border border-hairline rounded-lg px-4 py-3 shadow-soft hover:-translate-y-1 transition-transform">
              <div className="text-[10px] uppercase tracking-widest text-ink-soft font-mono mb-0.5">
                Portait
              </div>
              <div className="text-sm font-medium">Photo de profil</div>
            </div>
            <div className="absolute -top-4 -right-4 bg-card border border-hairline rounded-lg px-4 py-3 shadow-soft hover:-translate-y-1 transition-transform">
              <div className="text-[10px] uppercase tracking-widest text-brand font-mono mb-0.5 flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-success animate-pulse-ring" />
                Statut
              </div>
              <div className="text-sm font-medium">Ouvert aux missions</div>
            </div>
          </div>
        </div>

        {/* Marquee tech */}
        <div className="border-y border-hairline bg-parchment/60 overflow-hidden marquee-mask">
          <div className="py-4 flex items-center text-[13px] font-mono text-ink-soft">
            <div className="marquee-track">
              {[...Array(2)].map((_, dup) => (
                <div key={dup} className="flex items-center gap-8 pr-8" aria-hidden={dup === 1}>
                  <span className="text-brand">// Stack</span>
                  {[
                    "PHP",
                    "JavaScript",
                    "TypeScript",
                    "React",
                    "Next.js",
                    "Java",
                    "Spring Boot",
                    "Python",
                    "MySQL",
                    "PostgreSQL",
                    "Docker",
                    "Tailwind CSS",
                  ].map((t) => (
                    <span
                      key={t}
                      className="hover:text-ink transition-colors flex items-center gap-8"
                    >
                      {t}
                      <span className="text-hairline">✦</span>
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </header>

      {/* ABOUT */}
      <section
        id="about"
        ref={setRef(0)}
        className="reveal max-w-6xl mx-auto px-6 lg:px-10 py-24 lg:py-32"
      >
        <div className="grid lg:grid-cols-[1fr_2fr] gap-16">
          <div>
            <div className="text-kicker mb-4">À propos</div>
            <h2 className="text-display text-4xl lg:text-5xl leading-tight">
              Un developpeur full stack <em className="text-brand">rigoureux</em>, tourné vers la
              qualité et la livraison.
            </h2>
          </div>
          <div className="space-y-6 text-[15px] leading-relaxed text-ink-soft">
            <p>
              Développeur full stack basé à Bouaké, je conçois des applications web complètes — du
              premier trait d'interface au déploiement en production. Ma double formation MIAGE et
              BTS m'a donné les fondations théoriques et la discipline pour livrer du code robuste
              et maintenable.
            </p>
            <p>
              J'ai eu la chance de faire mes premières armes en entreprise chez{" "}
              <span className="text-ink font-medium">SYNELIA GROUP AFRICA</span> comme Backend
              Developer Intern. J'y ai découvert le rythme agile, la revue de code et la livraison
              continue — des pratiques que j'applique désormais sur chacun de mes projets clients.
            </p>
            <p>
              Aujourd'hui, je collabore avec des entrepreneurs, PME et startups africaines pour
              transformer leurs idées en produits numériques exploitables : e-commerce, plateformes
              e-learning, applications HealthTech, outils métier sur mesure.
            </p>
            <div className="pt-4 grid sm:grid-cols-3 gap-4">
              {[
                ["Rigueur", "Code propre, testé, documenté"],
                ["Livraison", "Delivery régulier, feedback court"],
                ["Impact", "Solutions pensées pour l'usage réel"],
              ].map(([t, d]) => (
                <div key={t} className="border-l-2 border-brand pl-3">
                  <div className="text-sm font-medium text-ink">{t}</div>
                  <div className="text-[13px] text-ink-soft">{d}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section
        id="skills"
        ref={setRef(1)}
        className="reveal border-t border-hairline bg-parchment/40"
      >
        <div className="max-w-6xl mx-auto px-6 lg:px-10 py-24 lg:py-32">
          <div className="mb-16 max-w-2xl">
            <div className="text-kicker mb-4">Stack technique</div>
            <h2 className="text-display text-4xl lg:text-5xl leading-tight mb-4">
              Compétences & Technologies
            </h2>
            <p className="text-ink-soft">
              Un stack complet pour concevoir des applications web robustes, de l'interface
              utilisateur jusqu'à la base de données.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-hairline border border-hairline rounded-xl overflow-hidden">
            {SKILLS.map((sk) => (
              <div key={sk.label} className="bg-card p-8 hover:bg-parchment/40 transition-colors">
                <div className="text-kicker mb-3">{sk.label}</div>
                <div className="text-display text-2xl mb-5">{sk.title}</div>
                <div className="flex flex-wrap gap-1.5">
                  {sk.items.map((i) => (
                    <span
                      key={i}
                      className="inline-flex items-center gap-1.5 text-[12.5px] px-2.5 py-1 rounded-md border border-hairline bg-background text-ink-soft"
                    >
                      {i}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section
        id="projects"
        ref={setRef(2)}
        className="reveal max-w-6xl mx-auto px-6 lg:px-10 py-24 lg:py-32"
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <div className="text-kicker mb-4">Réalisations</div>
            <h2 className="text-display text-4xl lg:text-5xl leading-tight mb-4">
              Projets récents
            </h2>
            <p className="text-ink-soft">
              Applications conçues de A à Z — interface soignée, logique métier solide et
              technologies modernes.
            </p>
          </div>
          <div className="flex flex-wrap gap-1">
            {filters.map((f) => (
              <button
                key={f}
                onClick={() => setActiveFilter(f)}
                className={`text-[12px] font-mono uppercase tracking-wider px-3 py-1.5 rounded-md transition-colors ${
                  activeFilter === f
                    ? "bg-ink text-ivory"
                    : "text-ink-soft hover:text-ink border border-hairline"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {filteredProjects.map((p, i) => (
            <a
              key={p.name}
              href={p.href}
              target="_blank"
              rel="noreferrer"
              className={`card-editorial card-editorial-hover tilt-card tilt-card-hover group p-8 flex flex-col ${
                p.featured ? "md:col-span-2 md:flex-row md:gap-10" : ""
              }`}
            >
              <div className={p.featured ? "md:w-1/2" : ""}>
                <div className="flex items-center gap-3 mb-6">
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-widest text-gold">
                    <span className="w-1 h-1 rounded-full bg-gold" />
                    {p.status}
                  </span>
                  <span className="text-[11px] font-mono uppercase tracking-widest text-ink-soft">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <div className="text-[13px] text-brand font-mono mb-3">{p.type}</div>
                <h3 className="text-display text-2xl lg:text-3xl mb-4 group-hover:text-brand transition-colors">
                  {p.name}
                </h3>
                <p className="text-[14.5px] text-ink-soft leading-relaxed mb-5">{p.desc}</p>
                <div className="flex flex-wrap gap-1.5">
                  {p.tags.map((t) => (
                    <span
                      key={t}
                      className="text-[11.5px] font-mono px-2 py-0.5 rounded border border-hairline bg-parchment/60 text-ink-soft"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <div className="mt-6 inline-flex items-center gap-1.5 text-[13px] font-medium text-ink group-hover:gap-3 transition-all">
                  Voir sur GitHub <span>↗</span>
                </div>
              </div>
              {p.featured && (
                <div className="hidden md:flex md:w-1/2 items-center justify-center bg-parchment/60 rounded-lg border border-hairline p-8">
                  <div className="text-center">
                    <div className="text-display text-6xl text-brand mb-2">★</div>
                    <div className="text-kicker">Projet phare</div>
                    <div className="text-[13px] text-ink-soft mt-2 max-w-xs">
                      Solution flagship — architecture full stack complète et impact utilisateur
                      mesurable.
                    </div>
                  </div>
                </div>
              )}
            </a>
          ))}
        </div>
      </section>

      {/* ARCHITECTURE */}
      <section ref={setRef(3)} className="reveal border-t border-hairline bg-parchment/40">
        <div className="max-w-6xl mx-auto px-6 lg:px-10 py-24 lg:py-32">
          <div className="mb-16 max-w-2xl">
            <div className="text-kicker mb-4">Architecture</div>
            <h2 className="text-display text-4xl lg:text-5xl leading-tight mb-4">
              Comment je conçois les applications
            </h2>
            <p className="text-ink-soft">
              Une approche full stack structurée, du client jusqu'au déploiement cloud.
            </p>
          </div>
          <div className="grid md:grid-cols-5 gap-4">
            {[
              { n: "01", t: "Frontend", d: "React · Next.js · Tailwind" },
              { n: "02", t: "API Gateway", d: "Auth · Routing · Rate limit" },
              { n: "03", t: "Backend", d: "PHP · Java · Spring Boot" },
              { n: "04", t: "Base de données", d: "MySQL · PostgreSQL" },
              { n: "05", t: "Déploiement", d: "Docker · Vercel · CI/CD" },
            ].map((l, idx) => (
              <div key={l.n} className="relative card-editorial p-6">
                <div className="text-[11px] font-mono text-brand mb-3">{l.n}</div>
                <div className="text-display text-xl mb-2">{l.t}</div>
                <div className="text-[13px] text-ink-soft font-mono">{l.d}</div>
                {idx < 4 && (
                  <div className="hidden md:block absolute top-1/2 -right-3 -translate-y-1/2 text-ink-soft text-lg">
                    →
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* EXPERIENCE */}
      <section
        id="experience"
        ref={setRef(4)}
        className="reveal max-w-6xl mx-auto px-6 lg:px-10 py-24 lg:py-32"
      >
        <div className="mb-16 max-w-2xl">
          <div className="text-kicker mb-4">Parcours</div>
          <h2 className="text-display text-4xl lg:text-5xl leading-tight mb-4">
            Expérience & Formation
          </h2>
          <p className="text-ink-soft">
            Un parcours académique solide, complété d'une expérience professionnelle backend réelle
            en entreprise.
          </p>
        </div>
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          <TimelineColumn title="Expérience professionnelle" items={EXPERIENCE} accent="brand" />
          <TimelineColumn title="Formation académique" items={EDUCATION} accent="gold" />
        </div>
      </section>

      {/* SERVICES */}
      <section
        id="services"
        ref={setRef(5)}
        className="reveal border-t border-hairline bg-parchment/40"
      >
        <div className="max-w-6xl mx-auto px-6 lg:px-10 py-24 lg:py-32">
          <div className="mb-16 max-w-2xl">
            <div className="text-kicker mb-4">Services</div>
            <h2 className="text-display text-4xl lg:text-5xl leading-tight mb-4">
              Ce que je peux construire pour vous
            </h2>
            <p className="text-ink-soft">
              Des solutions sur mesure, pensées pour l'usage réel et adaptées au marché africain.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-hairline border border-hairline rounded-xl overflow-hidden">
            {SERVICES.map((s, i) => (
              <div
                key={s.title}
                className="bg-card p-8 hover:bg-parchment/50 transition-colors group"
              >
                <div className="text-[11px] font-mono text-ink-soft mb-4">
                  ／{String(i + 1).padStart(2, "0")}
                </div>
                <h3 className="text-display text-2xl mb-3 group-hover:text-brand transition-colors">
                  {s.title}
                </h3>
                <p className="text-[14px] text-ink-soft leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" ref={setRef(6)} className="reveal border-t border-hairline">
        <div className="max-w-6xl mx-auto px-6 lg:px-10 py-24 lg:py-32 grid lg:grid-cols-[1.2fr_1fr] gap-16">
          <div>
            <div className="text-kicker mb-4">Contact</div>
            <h2 className="text-display text-5xl lg:text-6xl leading-[0.95] mb-6">
              Travaillons
              <br />
              <em className="text-brand">ensemble.</em>
            </h2>
            <p className="text-ink-soft text-[15px] leading-relaxed max-w-md mb-8">
              Disponible pour missions freelance, stages, CDI ou toute collaboration technique.
              Réponse sous 24 h ouvrées.
            </p>
            <a
              href="mailto:diabagatem28@gmail.com"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-md bg-ink text-ivory text-sm font-medium hover:bg-ink/90 transition-all hover:-translate-y-0.5"
            >
              Envoyer un email
              <span className="opacity-60">→</span>
            </a>
          </div>
          <div className="space-y-3">
            {[
              {
                label: "Email",
                value: "diabagatem28@gmail.com",
                href: "mailto:diabagatem28@gmail.com",
              },
              { label: "Téléphone", value: "+225 01 02 78 48 77", href: "tel:+2250102784877" },
              { label: "Localisation", value: "Bouaké, Côte d'Ivoire" },
              { label: "GitHub", value: "@HAYEKCODING", href: "https://github.com/HAYEKCODING" },
              {
                label: "LinkedIn",
                value: "Al-Hadj Mouhammad Diabagaté",
                href: "https://www.linkedin.com/in/al-hadj-mouhammad-al-hamine-sotigui-diabagate-9b9443406",
              },
            ].map((c) => {
              const Tag = c.href ? "a" : "div";
              return (
                <Tag
                  key={c.label}
                  {...(c.href
                    ? {
                        href: c.href,
                        target: c.href.startsWith("http") ? "_blank" : undefined,
                        rel: "noreferrer",
                      }
                    : {})}
                  className="block card-editorial card-editorial-hover px-5 py-4 flex items-center justify-between"
                >
                  <div>
                    <div className="text-[11px] font-mono uppercase tracking-widest text-ink-soft mb-1">
                      {c.label}
                    </div>
                    <div className="text-[14px] font-medium text-ink">{c.value}</div>
                  </div>
                  {c.href && <span className="text-ink-soft">↗</span>}
                </Tag>
              );
            })}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-hairline">
        <div className="max-w-6xl mx-auto px-6 lg:px-10 py-10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="w-1.5 h-1.5 rounded-full bg-brand" />
            <span className="font-display text-lg">Al Hadj Mouhammad Al Hamine Diabagaté</span>
          </div>
          <div className="text-[12px] font-mono text-ink-soft">
            © {new Date().getFullYear()} · Conçu & développé avec rigueur à Bouaké.
          </div>
        </div>
      </footer>
    </div>
  );
}

/* Animated counter — parses numeric prefix, keeps suffix (e.g. "5+", "100%") */
function Counter({ value, duration = 1200 }: { value: string; duration?: number }) {
  const match = value.match(/^(\d+)(.*)$/);
  const target = match ? parseInt(match[1], 10) : 0;
  const suffix = match ? match[2] : value;
  const [n, setN] = useState(0);
  const ref = useRef<HTMLSpanElement | null>(null);
  const started = useRef(false);
  const raf = useRef<number>(0);

  useEffect(() => {
    if (!ref.current || started.current) return;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting && !started.current) {
            started.current = true;
            if (prefersReduced) {
              setN(target);
              return;
            }
            const start = performance.now();
            const step = (t: number) => {
              const p = Math.min(1, (t - start) / duration);
              const eased = 1 - Math.pow(1 - p, 3);
              setN(Math.round(target * eased));
              if (p < 1) {
                raf.current = requestAnimationFrame(step);
              }
            };
            raf.current = requestAnimationFrame(step);
          }
        });
      },
      { threshold: 0.3 },
    );
    io.observe(ref.current);
    return () => {
      io.disconnect();
      if (raf.current) cancelAnimationFrame(raf.current);
    };
  }, [target, duration]);

  return (
    <span ref={ref} className="tabular-nums">
      {n}
      {suffix}
    </span>
  );
}

function TimelineColumn({
  title,
  items,
  accent,
}: {
  title: string;
  items: { date: string; role: string; org: string; desc: string; tags: string[] }[];
  accent: "brand" | "gold";
}) {
  const dot = accent === "brand" ? "bg-brand" : "bg-gold";
  const line = "bg-hairline";
  return (
    <div>
      <div className="text-[12px] font-mono uppercase tracking-widest text-ink-soft mb-8">
        {title}
      </div>
      <div className="relative pl-8">
        <div className={`absolute left-1.5 top-2 bottom-2 w-px ${line}`} />
        {items.map((it, idx) => (
          <div key={idx} className="relative pb-10 last:pb-0">
            <span
              className={`absolute -left-[27px] top-1.5 w-3 h-3 rounded-full ${dot} ring-4 ring-background`}
            />
            <div className="inline-flex items-center text-[11px] font-mono uppercase tracking-widest text-ink-soft mb-2 px-2 py-0.5 rounded border border-hairline bg-card">
              {it.date}
            </div>
            <div className="text-display text-xl mb-1">{it.role}</div>
            <div
              className={`text-[13px] font-medium mb-3 ${accent === "brand" ? "text-brand" : "text-gold"}`}
            >
              {it.org}
            </div>
            <p className="text-[14px] text-ink-soft leading-relaxed mb-3">{it.desc}</p>
            <div className="flex flex-wrap gap-1.5">
              {it.tags.map((t) => (
                <span
                  key={t}
                  className="text-[11.5px] font-mono px-2 py-0.5 rounded border border-hairline bg-parchment/60 text-ink-soft"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
