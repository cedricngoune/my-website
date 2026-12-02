"use client";

import { useState } from "react";

type Round = {
  /** Jeu du bug : nom du fichier et indice affichés au-dessus du code */
  file?: string;
  hint?: string;
  question?: string;
  options: string[];
  answer: number;
  explain: string;
};

type Game = {
  label: string;
  kind: "code" | "choice";
  title: [string, string];
  intro: string;
  next: string;
  right: string;
  wrong: string;
  rounds: Round[];
  /** Message de fin selon le score (0 à 3) */
  ends: [string, string, string, string];
};

const games: Game[] = [
  {
    label: "Trouvez le bug",
    kind: "code",
    title: ["Trouvez", "le bug."],
    intro:
      "Chaque jour, je traque les bugs. À votre tour : cliquez sur la ligne qui cloche. Pas besoin de savoir coder, juste d’avoir l’œil.",
    next: "Bug suivant",
    right: "Bien vu !",
    wrong: "Raté, c’était la ligne entourée.",
    rounds: [
      {
        file: "panier.js",
        hint: "Indice : un calcul",
        options: ["function total(prix, quantite) {", "  const tva = 1.2;", "  return (prix + quantite) * tva;", "}"],
        answer: 2,
        explain: "Un total, c’est prix × quantité, pas prix + quantité. Trois baguettes à 1 € feraient 4,80 €.",
      },
      {
        file: "semaine.js",
        hint: "Indice : une boucle",
        options: ['const jours = ["lun", "mar", "mer"];', "for (let i = 0; i <= jours.length; i++) {", "  afficher(jours[i]);", "}"],
        answer: 1,
        explain: "Avec <= la boucle fait un tour de trop et affiche « undefined » après mercredi. Il fallait <.",
      },
      {
        file: "commande.js",
        hint: "Indice : une condition",
        options: ["if (panier.length = 0) {", '  afficher("Votre panier est vide");', "} else {", "  passerCommande(panier);", "}"],
        answer: 0,
        explain: "Un seul = vide le panier au lieu de le vérifier. Il fallait === pour comparer.",
      },
    ],
    ends: [
      "Zéro… Pas grave : repérer les bugs, c’est mon métier, pas le vôtre.",
      "Un sur trois. Un début d’instinct, je m’occupe du reste.",
      "Deux sur trois, pas mal du tout ! On fait équipe ?",
      "Sans faute. Vous avez l’œil : imaginez ce qu’on ferait ensemble.",
    ],
  },
  {
    label: "Jeu de mots",
    kind: "choice",
    title: ["Qui", "suis-je ?"],
    intro: "Trois devinettes, un seul mot à trouver à chaque fois. Lisez bien : tout est dans le double sens.",
    next: "Devinette suivante",
    right: "Exactement !",
    wrong: "Presque ! La bonne réponse est entourée.",
    rounds: [
      {
        question: "Plus on m’enlève de terre, plus je deviens grand. Qui suis-je ?",
        options: ["Une ombre", "Un trou", "Un ballon"],
        answer: 1,
        explain: "Plus on creuse un trou, plus il grandit.",
      },
      {
        question: "Je commence la nuit et je termine le matin. Qui suis-je ?",
        options: ["La lune", "Un rêve", "La lettre N"],
        answer: 2,
        explain: "« Nuit » commence par un N, « matin » finit par un N.",
      },
      {
        question: "J’ai plein de touches mais je n’ouvre aucune porte. Qui suis-je ?",
        options: ["Un trousseau", "Un clavier", "Une serrure"],
        answer: 1,
        explain: "Des touches, pas des clés : c’est mon outil de travail préféré.",
      },
    ],
    ends: [
      "Zéro, mais vous avez souri, et c’est l’essentiel.",
      "Un sur trois. Les mots, c’est piégeux !",
      "Deux sur trois, joli coup d’esprit.",
      "Trois sur trois. Vous maniez les mots comme moi le code.",
    ],
  },
  {
    label: "Vrai ou faux",
    kind: "choice",
    title: ["Vrai", "ou faux ?"],
    intro: "Trois affirmations sur le web que vous utilisez tous les jours. Faites confiance à votre intuition.",
    next: "Question suivante",
    right: "Bonne réponse !",
    wrong: "Eh non !",
    rounds: [
      {
        question: "Le tout premier site web, mis en ligne en 1991, est encore consultable aujourd’hui.",
        options: ["Vrai", "Faux"],
        answer: 0,
        explain: "Il a été remis en ligne par le CERN, à son adresse d’origine.",
      },
      {
        question: "Aujourd’hui, plus de la moitié des visites sur le web se font depuis un téléphone.",
        options: ["Vrai", "Faux"],
        answer: 0,
        explain: "C’est pour ça que chaque site que je crée est pensé d’abord pour le mobile.",
      },
      {
        question: "Le @ des adresses e-mail a été inventé pour Internet.",
        options: ["Vrai", "Faux"],
        answer: 1,
        explain: "Il existait depuis des siècles chez les marchands. Il a juste été choisi pour l’e-mail en 1971.",
      },
    ],
    ends: [
      "Zéro, mais vous en savez plus maintenant !",
      "Un sur trois. Le web cache bien son jeu.",
      "Deux sur trois, belle culture web.",
      "Sans faute ! Vous connaissez le web sur le bout des doigts.",
    ],
  },
];

/** Cercle à main levée qui se dessine autour de la bonne réponse. */
function AnswerCircle({ className }: { className: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 400 60"
      preserveAspectRatio="none"
      className={`pointer-events-none absolute overflow-visible ${className}`}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
    >
      <path
        className="draw-line"
        pathLength={1}
        vectorEffect="non-scaling-stroke"
        style={{ animationDuration: "0.7s" }}
        d="M230 4C120 0 8 8 4 30c-4 22 110 28 210 27 100-1 182-8 180-28C392 10 300 2 190 6"
      />
    </svg>
  );
}

function Arrow() {
  return (
    <svg aria-hidden="true" width="22" height="12" viewBox="0 0 22 12" fill="none" stroke="currentColor" strokeWidth={1.4} strokeLinecap="round" strokeLinejoin="round">
      <path d="M1 6h19M15 1l5 5-5 5" />
    </svg>
  );
}

const nextLinkClass =
  "next-link inline-flex min-h-11 cursor-pointer items-center gap-2.5 text-[13px] uppercase tracking-[0.12em] text-ink";

/**
 * « Petite pause » : trois mini-jeux au choix (onglets), trois manches chacun.
 * La bonne réponse se fait entourer à la main, et le score final renvoie vers le contact.
 */
export function MiniGames() {
  const [gameIndex, setGameIndex] = useState(0);
  const [round, setRound] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const game = games[gameIndex];
  const current = game.rounds[round];
  const answered = picked !== null;
  const isLastRound = round === game.rounds.length - 1;

  const startGame = (index: number) => {
    setGameIndex(index);
    setRound(0);
    setPicked(null);
    setScore(0);
    setFinished(false);
  };

  const pick = (index: number) => {
    if (answered) return;
    setPicked(index);
    if (index === current.answer) setScore((value) => value + 1);
  };

  const next = () => {
    if (isLastRound) {
      setFinished(true);
      return;
    }
    setRound((value) => value + 1);
    setPicked(null);
  };

  const optionState = (index: number) => (answered && index === picked && index !== current.answer ? " is-wrong" : "");
  const hasNextGame = gameIndex < games.length - 1;

  return (
    <div className="flex flex-col gap-10 font-avenir">
      <div role="tablist" aria-label="Choisir un jeu" className="sd-rise flex flex-wrap gap-2">
        {games.map((item, index) => {
          const isCurrent = index === gameIndex;
          return (
            <button
              key={item.label}
              type="button"
              role="tab"
              aria-selected={isCurrent}
              onClick={() => startGame(index)}
              className={`inline-flex min-h-11 cursor-pointer items-center gap-2.5 rounded-full border px-4.5 text-[13px] uppercase tracking-[0.1em] transition-colors ${
                isCurrent ? "border-ink bg-ink text-sand" : "border-rule text-ink-muted hover:border-ink hover:text-ink"
              }`}
            >
              <span className="text-xs">{String(index + 1).padStart(2, "0")}</span>
              {item.label}
            </button>
          );
        })}
      </div>

      <div className="sd-rise grid items-start gap-[clamp(32px,6vw,96px)] md:grid-cols-[5fr_7fr]">
        <div className="flex flex-col gap-5">
          <h2 id="jeu-titre" className="text-[clamp(40px,5vw,72px)] font-semibold uppercase leading-[0.95] tracking-[-0.03em]">
            {game.title[0]}
            <br />
            {game.title[1]}
          </h2>
          <p className="max-w-[420px] text-lg leading-relaxed text-ink-muted">{game.intro}</p>
          <p className="text-[13px] uppercase tracking-[0.08em] text-ink-muted" aria-live="polite">
            Manche {Math.min(round + 1, game.rounds.length)} / {game.rounds.length} · Score {score}
          </p>
        </div>

        {finished ? (
          <div className="flex flex-col items-start gap-6 border-t border-ink pt-7" aria-live="polite">
            <p className="text-[clamp(56px,8vw,120px)] font-semibold leading-none tracking-[-0.04em]">
              {score}/{game.rounds.length}
            </p>
            <p className="max-w-[520px] text-xl leading-normal">{game.ends[score]}</p>
            <div className="flex flex-wrap items-center gap-7">
              <button type="button" className={nextLinkClass} onClick={() => startGame(hasNextGame ? gameIndex + 1 : 0)}>
                {hasNextGame ? `Jeu suivant : ${games[gameIndex + 1].label}` : "Rejouer depuis le début"}
                <Arrow />
              </button>
              <a href="#contact" className={nextLinkClass}>
                On en parle ↗
              </a>
            </div>
          </div>
        ) : (
          <div className="flex flex-col gap-6">
            {game.kind === "code" ? (
              <div className="overflow-hidden rounded-2xl border border-ink bg-[#f2f2ef]">
                <div className="flex justify-between gap-4 border-b border-rule px-4.5 py-3 text-xs text-ink-muted">
                  <span>{current.file}</span>
                  <span>{current.hint}</span>
                </div>
                <ol className="py-3 text-[clamp(13px,1.4vw,17px)]">
                  {current.options.map((line, index) => (
                    <li key={index} className="relative">
                      <button
                        type="button"
                        disabled={answered}
                        onClick={() => pick(index)}
                        className={`game-line flex min-h-11 w-full items-center px-4.5 py-2 text-left transition-[background-color,padding] duration-300 enabled:cursor-pointer enabled:hover:bg-[#e4e4e0] enabled:hover:pl-6.5${optionState(index)}`}
                      >
                        <span className="w-7 shrink-0 text-ink-soft">{index + 1}</span>
                        <span className="whitespace-pre">{line}</span>
                      </button>
                      {answered && index === current.answer && (
                        <AnswerCircle className="-top-1.5 left-2 h-[calc(100%+12px)] w-[calc(100%-16px)]" />
                      )}
                    </li>
                  ))}
                </ol>
              </div>
            ) : (
              <div className="flex flex-col gap-7 border-t border-ink pt-7">
                <p className="text-[clamp(22px,2.2vw,30px)] font-semibold leading-snug">{current.question}</p>
                <div className="flex flex-wrap gap-3.5">
                  {current.options.map((option, index) => (
                    <span key={option} className="relative inline-block">
                      <button
                        type="button"
                        disabled={answered}
                        onClick={() => pick(index)}
                        className={`game-chip min-h-12 rounded-full border border-ink px-5.5 text-[17px] transition-colors enabled:cursor-pointer enabled:hover:bg-ink enabled:hover:text-sand${optionState(index)}`}
                      >
                        {option}
                      </button>
                      {answered && index === current.answer && (
                        <AnswerCircle className="-left-2.5 -top-2.5 h-[calc(100%+20px)] w-[calc(100%+20px)]" />
                      )}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {answered && (
              <div className="flex flex-wrap items-end justify-between gap-5" aria-live="polite">
                <p className="max-w-[520px] text-[17px] leading-normal">
                  <strong className="font-semibold">{picked === current.answer ? game.right : game.wrong}</strong>{" "}
                  {current.explain}
                </p>
                <button type="button" className={nextLinkClass} onClick={next}>
                  {isLastRound ? "Voir mon score" : game.next}
                  <Arrow />
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
