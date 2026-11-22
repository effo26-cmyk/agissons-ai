
"use client";

import { useState } from "react";

const sujets = [
  {
    titre: "Union africaine",
    domaine: "Afrique",
    description: "Institutions africaines, intégration continentale et coopération.",
  },
  {
    titre: "CEDEAO",
    domaine: "Afrique",
    description: "Intégration régionale, sécurité et relations entre États ouest-africains.",
  },
  {
    titre: "Relations Sénégal–Afrique",
    domaine: "Diplomatie",
    description: "Relations bilatérales, coopération et intérêts stratégiques du Sénégal.",
  },
  {
    titre: "Nations unies",
    domaine: "Organisations internationales",
    description: "Diplomatie multilatérale, résolutions et opérations internationales.",
  },
  {
    titre: "Grandes puissances",
    domaine: "Puissances mondiales",
    description: "Relations entre les États-Unis, la Chine, la Russie et l'Europe.",
  },
  {
    titre: "Sécurité régionale",
    domaine: "Défense et sécurité",
    description: "Conflits, prévention des crises et coopération sécuritaire.",
  },
  {
    titre: "Énergie et ressources",
    domaine: "Économie stratégique",
    description: "Pétrole, gaz, minerais, souveraineté énergétique et intérêts économiques.",
  },
  {
    titre: "Géopolitique maritime",
    domaine: "Défense et sécurité",
    description: "Océans, routes commerciales, pêche et sécurité maritime.",
  },
];

export default function GeopolitiquePage() {
  const [recherche, setRecherche] = useState("");
  const [domaine, setDomaine] = useState("Tous");

  const domaines = [
    "Tous",
    ...Array.from(new Set(sujets.map((item) => item.domaine))),
  ];

  const resultats = sujets.filter((item) => {
    const correspondRecherche =
      item.titre.toLowerCase().includes(recherche.toLowerCase()) ||
      item.description.toLowerCase().includes(recherche.toLowerCase());

    const correspondDomaine =
      domaine === "Tous" || item.domaine === domaine;

    return correspondRecherche && correspondDomaine;
  });

  return (
    <main className="min-h-screen bg-slate-950 p-4 text-white md:p-8">
      <div className="mx-auto max-w-6xl">
        <a href="/" className="text-sm text-emerald-400 hover:underline">
          ← Retour au tableau de bord
        </a>

        <header className="mb-8 mt-6">
          <p className="text-sm font-bold uppercase tracking-widest text-emerald-400">
            AGISSONS AI
          </p>
          <h1 className="mt-2 text-3xl font-black">
            Géopolitique et relations internationales
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-400">
            Analyser les rapports de force internationaux, les enjeux africains
            et les intérêts stratégiques du Sénégal.
          </p>
        </header>

        <section className="mb-8 rounded-2xl border border-emerald-500/30 bg-emerald-950/30 p-6">
          <h2 className="text-xl font-bold text-emerald-400">
            Observatoire géopolitique
          </h2>
          <p className="mt-2 text-sm leading-6 text-slate-300">
            Suivre les évolutions diplomatiques, économiques et sécuritaires,
            en distinguant les faits confirmés des analyses et des hypothèses.
          </p>
        </section>

        <section className="mb-6">
          <label className="mb-2 block text-sm font-semibold">
            Rechercher un sujet
          </label>
          <input
            value={recherche}
            onChange={(e) => setRecherche(e.target.value)}
            placeholder="Exemple : CEDEAO, Chine, pétrole, sécurité..."
            className="w-full rounded-xl border border-slate-700 bg-slate-900 p-4 text-sm outline-none focus:border-emerald-500"
          />
        </section>

        <section className="mb-6">
          <h2 className="mb-3 font-bold">Domaines géopolitiques</h2>
          <div className="flex flex-wrap gap-2">
            {domaines.map((item) => (
              <button
                key={item}
                onClick={() => setDomaine(item)}
                className={`rounded-full px-4 py-2 text-sm ${
                  domaine === item
                    ? "bg-emerald-500 font-bold text-slate-950"
                    : "border border-slate-700 bg-slate-900 text-slate-300"
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </section>

        <section className="grid gap-4 md:grid-cols-2">
          {resultats.map((item) => (
            <article
              key={item.titre}
              className="rounded-xl border border-slate-800 bg-slate-900 p-5"
            >
              <p className="text-xs font-bold uppercase tracking-wider text-emerald-400">
                {item.domaine}
              </p>
              <h3 className="mt-3 text-lg font-bold">{item.titre}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-400">
                {item.description}
              </p>
            </article>
          ))}
        </section>

        {resultats.length === 0 && (
          <p className="rounded-xl border border-slate-800 p-6 text-center text-slate-400">
            Aucun sujet trouvé.
          </p>
        )}

        <section className="mt-8 rounded-xl border border-amber-500/30 bg-amber-950/20 p-5">
          <h2 className="font-bold text-amber-300">Règle de documentation</h2>
          <p className="mt-2 text-sm leading-6 text-slate-300">
            Chaque analyse devra préciser la date, les acteurs concernés,
            les sources consultées et le degré de confirmation des informations.
            Une hypothèse ne doit jamais être présentée comme un fait établi.
          </p>
        </section>

        <footer className="mt-8 border-t border-slate-800 pt-5 text-center text-xs text-slate-500">
          AGISSONS AI — Observatoire géopolitique.
        </footer>
      </div>
    </main>
  );
}
