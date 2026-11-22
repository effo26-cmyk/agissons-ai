
"use client";

import { useState } from "react";

const modules = [
  { name: "Tableau de bord", icon: "🏠" },
  { name: "Assistant IA", icon: "🤖" },
  { name: "Investigation", icon: "🔎" },
  { name: "Politique", icon: "🏛️" },
  { name: "Institutions", icon: "⚖️" },
  { name: "Économie & finances", icon: "📊" },
  { name: "Géopolitique", icon: "🌍" },
  { name: "Archives & veille", icon: "📰" },
  { name: "Publications", icon: "✍️" },
];

export default function Home() {
  const [active, setActive] = useState("Tableau de bord");

  return (
    <main className="min-h-screen bg-slate-950 text-white md:flex">
      <aside className="w-full border-b border-slate-800 bg-slate-900 p-5 md:min-h-screen md:w-72 md:border-b-0 md:border-r">
        <div className="mb-8">
          <h1 className="text-3xl font-black tracking-wider text-emerald-400">
            AGISSONS
          </h1>
          <p className="mt-1 text-sm text-slate-400">INTELLIGENCE & VEILLE</p>
          <p className="mt-3 text-xs text-slate-500">Plateforme d'analyse stratégique</p>
        </div>

        <p className="mb-3 text-xs font-bold uppercase tracking-widest text-slate-500">
          Navigation
        </p>

        <nav className="grid grid-cols-2 gap-2 md:grid-cols-1">
          {modules.map((module) => (
            <button
              key={module.name}
              onClick={() => setActive(module.name)}
              className={`rounded-lg px-3 py-3 text-left text-sm transition ${
                active === module.name
                  ? "bg-emerald-500 font-bold text-slate-950"
                  : "bg-slate-800 text-slate-300 hover:bg-slate-700"
              }`}
            >
              <span className="mr-2">{module.icon}</span>
              {module.name}
            </button>
          ))}
        </nav>

        <div className="mt-8 rounded-xl border border-slate-700 p-4">
          <p className="text-sm font-bold text-emerald-400">AGISSONS</p>
          <p className="mt-2 text-xs leading-5 text-slate-400">
            Comprendre les faits. Vérifier les informations. Éclairer le débat public.
          </p>
        </div>
      </aside>

      <section className="min-w-0 flex-1 p-5 md:p-8">
        <header className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm text-slate-400">Plateforme AGISSONS</p>
            <h2 className="mt-1 text-2xl font-bold">{active}</h2>
          </div>
          <span className="rounded-full border border-emerald-500/40 px-4 py-2 text-xs text-emerald-400">
            ● Espace de travail
          </span>
        </header>

        <div className="mb-8 rounded-2xl border border-emerald-500/30 bg-gradient-to-r from-emerald-950 to-slate-900 p-6 md:p-8">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-emerald-400">
            Bienvenue sur AGISSONS AI
          </p>
          <h3 className="max-w-2xl text-2xl font-bold md:text-4xl">
            L'information vérifiée au service de l'analyse et de l'action.
          </h3>
          <p className="mt-4 max-w-2xl text-sm leading-6 text-slate-300">
            Une plateforme pour suivre l'actualité, analyser les politiques
            publiques et documenter les transformations du Sénégal.
          </p>
        </div>

        <h3 className="mb-4 text-lg font-bold">Nos espaces de travail</h3>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {modules.slice(1).map((module) => (
            <button
              key={module.name}
              onClick={() => setActive(module.name)}
              className="rounded-xl border border-slate-800 bg-slate-900 p-5 text-left transition hover:border-emerald-500"
            >
              <span className="text-3xl">{module.icon}</span>
              <h4 className="mt-4 font-bold">{module.name}</h4>
              <p className="mt-2 text-sm text-slate-400">
                Accéder à cet espace de travail.
              </p>
              <p className="mt-4 text-sm font-semibold text-emerald-400">
                Ouvrir l'espace →
              </p>
            </button>
          ))}
        </div>

        <footer className="mt-10 border-t border-slate-800 pt-5 text-xs text-slate-500">
          AGISSONS AI — Plateforme de veille et d'analyse stratégique.
        </footer>
      </section>
    </main>
  );
}
