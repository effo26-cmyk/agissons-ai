
"use client";

import { useState } from "react";

export default function AssistantPage() {
  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState<
    { role: string; content: string }[]
  >([]);

  function envoyerMessage() {
    if (!question.trim()) return;

    setMessages([
      ...messages,
      { role: "user", content: question },
    ]);

    setQuestion("");
  }

  return (
    <main className="min-h-screen bg-slate-950 p-4 text-white md:p-8">
      <div className="mx-auto flex max-w-5xl flex-col">
        <header className="mb-6 border-b border-slate-800 pb-5">
          <a
            href="/"
            className="text-sm text-emerald-400 hover:underline"
          >
            ← Retour au tableau de bord
          </a>

          <h1 className="mt-5 text-3xl font-black text-emerald-400">
            AGISSONS AI
          </h1>

          <h2 className="mt-2 text-xl font-bold">
            Assistant intelligent
          </h2>

          <p className="mt-2 text-sm text-slate-400">
            Votre espace d'analyse, de recherche et de réflexion stratégique.
          </p>
        </header>

        <section className="flex min-h-[65vh] flex-col rounded-2xl border border-slate-800 bg-slate-900 p-4 md:p-6">
          <div className="mb-5">
            <p className="font-bold text-emerald-400">
              Assistant AGISSONS
            </p>
            <p className="mt-1 text-xs text-slate-400">
              Posez votre question pour commencer.
            </p>
          </div>

          <div className="flex-1 space-y-4 overflow-y-auto">
            {messages.length === 0 && (
              <div className="rounded-xl bg-slate-800 p-5">
                <p className="font-semibold">
                  Bienvenue dans votre espace de travail.
                </p>
                <p className="mt-2 text-sm leading-6 text-slate-300">
                  Vous pourrez préparer des analyses politiques,
                  examiner des données économiques et organiser
                  vos recherches.
                </p>
              </div>
            )}

            {messages.map((message, index) => (
              <div
                key={index}
                className={`max-w-[90%] rounded-xl p-4 ${
                  message.role === "user"
                    ? "ml-auto bg-emerald-700"
                    : "bg-slate-800"
                }`}
              >
                <p className="mb-2 text-xs font-bold uppercase text-slate-300">
                  {message.role === "user" ? "Vous" : "Assistant"}
                </p>
                <p className="whitespace-pre-wrap text-sm">
                  {message.content}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-5 border-t border-slate-700 pt-4">
            <textarea
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  envoyerMessage();
                }
              }}
              placeholder="Écrivez votre question ici..."
              rows={3}
              className="w-full resize-none rounded-xl border border-slate-700 bg-slate-950 p-4 text-sm outline-none focus:border-emerald-500"
            />

            <div className="mt-3 flex justify-end">
              <button
                onClick={envoyerMessage}
                className="rounded-xl bg-emerald-500 px-6 py-3 font-bold text-slate-950 hover:bg-emerald-400"
              >
                Envoyer →
              </button>
            </div>
          </div>
        </section>

        <p className="mt-4 text-center text-xs text-slate-500">
          AGISSONS AI — Recherche, analyse et veille stratégique.
        </p>
      </div>
    </main>
  );
}
