"use client";

import { useEffect, useState } from "react";
import type { Lang } from "@portfolio/content/src/labels";
import { gamesEn } from "@/src/components/grand/mini-games-en";
import { GiftReward } from "@/src/components/noel/gift-reward";

export type Round = {
  /** Jeu du bug : nom du fichier et indice affichés au-dessus du code */
  file?: string;
  hint?: string;
  question?: string;
  options: string[];
  answer: number;
  explain: string;
};

export type Game = {
  label: string;
  kind: "code" | "choice";
  title: [string, string];
  intro: string;
  next: string;
  right: string;
  wrong: string;
  /** Réserve de questions : 3 sont tirées au hasard à chaque partie */
  rounds: Round[];
  /** Message de fin selon le score (0 à 3) */
  ends: [string, string, string, string];
};

const gamesFr: Game[] = [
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
        options: [
          "function total(prix, quantite) {",
          "  const tva = 1.2;",
          "  return (prix + quantite) * tva;",
          "}",
        ],
        answer: 2,
        explain:
          "Un total, c’est prix × quantité, pas prix + quantité. Trois baguettes à 1 € feraient 4,80 €.",
      },
      {
        file: "semaine.js",
        hint: "Indice : une boucle",
        options: [
          'const jours = ["lun", "mar", "mer"];',
          "for (let i = 0; i <= jours.length; i++) {",
          "  afficher(jours[i]);",
          "}",
        ],
        answer: 1,
        explain:
          "Avec <= la boucle fait un tour de trop et affiche « undefined » après mercredi. Il fallait <.",
      },
      {
        file: "commande.js",
        hint: "Indice : une condition",
        options: [
          "if (panier.length = 0) {",
          '  afficher("Votre panier est vide");',
          "} else {",
          "  passerCommande(panier);",
          "}",
        ],
        answer: 0,
        explain:
          "Un seul = vide le panier au lieu de le vérifier. Il fallait === pour comparer.",
      },
      {
        file: "prenom.js",
        hint: "Indice : une majuscule",
        options: ['const prenom = "Léa";', 'afficher("Bonjour " + Prenom);'],
        answer: 1,
        explain:
          "« Prenom » avec un P majuscule n’existe pas : pour le code, prenom et Prenom sont deux choses différentes.",
      },
      {
        file: "remise.js",
        hint: "Indice : un pourcentage",
        options: [
          "function prixSolde(prix) {",
          "  // remise de 20 %",
          "  return prix * 20;",
          "}",
        ],
        answer: 2,
        explain:
          "Pour 20 % de remise, il faut prix × 0,8. Là, un pull à 10 € passe à 200 €.",
      },
      {
        file: "majorite.js",
        hint: "Indice : une comparaison",
        options: ["if (age > 18) {", '  afficher("Accès autorisé");', "}"],
        answer: 0,
        explain:
          "À 18 ans pile, on est majeur mais refusé. Il fallait >= (supérieur ou égal).",
      },
      {
        file: "moyenne.js",
        hint: "Indice : une division",
        options: [
          "const notes = [12, 15, 18];",
          "const somme = 12 + 15 + 18;",
          "const moyenne = somme / 2;",
        ],
        answer: 2,
        explain:
          "Il y a trois notes, donc on divise par 3. Avec 2, la moyenne grimpe à 22,5 sur 20.",
      },
      {
        file: "horloge.js",
        hint: "Indice : le temps",
        options: [
          "// faire tic-tac toutes les secondes",
          "setInterval(tictac, 1);",
        ],
        answer: 1,
        explain:
          "Le temps se compte en millisecondes : 1 fait tic-tac mille fois par seconde. Il fallait 1000.",
      },
      {
        file: "fruits.js",
        hint: "Indice : le premier",
        options: [
          'const fruits = ["pomme", "kiwi"];',
          "afficher(fruits[1]); // la pomme",
        ],
        answer: 1,
        explain:
          "Le code compte à partir de 0 : fruits[0] est la pomme, fruits[1] le kiwi.",
      },
      {
        file: "inscription.js",
        hint: "Indice : un mot de passe",
        options: [
          "if (motDePasse.length > 8) {",
          '  refuser("Mot de passe trop court");',
          "}",
        ],
        answer: 0,
        explain:
          "Le test est à l’envers : il refuse les mots de passe longs. Il fallait < 8.",
      },
    ],
    ends: [
      "0/3 ... Pas grave : repérer les bugs, c’est mon métier, pas le vôtre.",
      "1/3, un début d’instinct, je m’occupe du reste.",
      "2/3, pas mal du tout ! vous avez l’œil, et c’est ce qui compte.",
      "Bravo! 3/3",
    ],
  },
  {
    label: "Jeu de mots",
    kind: "choice",
    title: ["Qui", "suis-je ?"],
    intro:
      "Trois devinettes, un seul mot à trouver à chaque fois. Lisez bien : tout est dans le double sens.",
    next: "Devinette suivante",
    right: "Exactement !",
    wrong: "Presque ! La bonne réponse est entourée.",
    rounds: [
      {
        question:
          "Plus on m’enlève de terre, plus je deviens grand. Qui suis-je ?",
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
        question:
          "J’ai plein de touches mais je n’ouvre aucune porte. Qui suis-je ?",
        options: ["Un trousseau", "Un clavier", "Une serrure"],
        answer: 1,
        explain:
          "Des touches, pas des clés : c’est mon outil de travail préféré.",
      },
      {
        question:
          "Je suis plein de trous, mais je retiens l’eau. Qui suis-je ?",
        options: ["Une passoire", "Une éponge", "Un filet"],
        answer: 1,
        explain: "L’éponge est pleine de trous et garde pourtant l’eau.",
      },
      {
        question: "Plus je sèche, plus je suis mouillée. Qui suis-je ?",
        options: ["Une serviette", "Une éponge", "La pluie"],
        answer: 0,
        explain: "Plus la serviette sèche quelqu’un, plus elle se mouille.",
      },
      {
        question: "J’ai des aiguilles, mais je ne pique pas. Qui suis-je ?",
        options: ["Un sapin", "Un hérisson", "Une horloge"],
        answer: 2,
        explain:
          "Les aiguilles de l’horloge tournent sans jamais piquer, contrairement à celles du sapin.",
      },
      {
        question: "Je monte et je descends sans jamais bouger. Qui suis-je ?",
        options: ["Un ascenseur", "Un escalier", "Un ballon"],
        answer: 1,
        explain: "On monte et on descend l’escalier, mais lui reste en place.",
      },
      {
        question: "J’ai un lit, mais je ne dors jamais. Qui suis-je ?",
        options: ["Une rivière", "Un hôpital", "Un chat"],
        answer: 0,
        explain: "La rivière coule dans son lit, jour et nuit.",
      },
      {
        question:
          "Je réponds dans toutes les langues sans en avoir appris une seule. Qui suis-je ?",
        options: ["Un traducteur", "Un perroquet", "L’écho"],
        answer: 2,
        explain:
          "L’écho répète tout ce qu’on lui dit, dans n’importe quelle langue.",
      },
      {
        question: "J’ai des dents, mais je ne mange jamais. Qui suis-je ?",
        options: ["Un peigne", "Un requin", "Un bébé"],
        answer: 0,
        explain: "Les dents du peigne servent à démêler, pas à croquer.",
      },
    ],
    ends: [
      "0/3 ... Pas grave : repérer les bugs, c’est mon métier, pas le vôtre.",
      "1/3, un début d’instinct, je m’occupe du reste.",
      "2/3, pas mal du tout ! vous avez l’œil, et c’est ce qui compte.",
      "3/3. Vous maniez les mots comme moi le code.",
    ],
  },
  {
    label: "Vrai ou faux",
    kind: "choice",
    title: ["Vrai", "ou faux ?"],
    intro:
      "Trois affirmations sur le web que vous utilisez tous les jours. Faites confiance à votre intuition.",
    next: "Question suivante",
    right: "Bonne réponse !",
    wrong: "Eh non !",
    rounds: [
      {
        question:
          "Le tout premier site web, mis en ligne en 1991, est encore consultable aujourd’hui.",
        options: ["Vrai", "Faux"],
        answer: 0,
        explain:
          "Il a été remis en ligne par le CERN, à son adresse d’origine.",
      },
      {
        question:
          "Aujourd’hui, plus de la moitié des visites sur le web se font depuis un téléphone.",
        options: ["Vrai", "Faux"],
        answer: 0,
        explain:
          "C’est pour ça que chaque site que je crée est pensé d’abord pour le mobile.",
      },
      {
        question: "Le @ des adresses e-mail a été inventé pour Internet.",
        options: ["Vrai", "Faux"],
        answer: 1,
        explain:
          "Il existait depuis des siècles chez les marchands. Il a juste été choisi pour l’e-mail en 1971.",
      },
      {
        question:
          "Le tout premier nom de domaine en .com a été enregistré en 1985.",
        options: ["Vrai", "Faux"],
        answer: 0,
        explain: "C’était symbolics.com, le 15 mars 1985. Il existe toujours.",
      },
      {
        question:
          "Le mot « bug » vient d’un vrai insecte trouvé dans un ordinateur.",
        options: ["Vrai", "Faux"],
        answer: 1,
        explain:
          "Le mot existait déjà chez les ingénieurs. Le papillon trouvé dans un ordinateur en 1947 n’était qu’un clin d’œil.",
      },
      {
        question: "Wi-Fi veut dire « Wireless Fidelity ».",
        options: ["Vrai", "Faux"],
        answer: 1,
        explain:
          "C’est un nom inventé par une agence de marketing, il ne veut rien dire de précis.",
      },
      {
        question:
          "Le tout premier SMS de l’histoire disait « Merry Christmas ».",
        options: ["Vrai", "Faux"],
        answer: 0,
        explain:
          "Envoyé en décembre 1992 depuis un ordinateur vers un téléphone. Joyeux Noël !",
      },
      {
        question:
          "La première vidéo publiée sur YouTube montre des éléphants dans un zoo.",
        options: ["Vrai", "Faux"],
        answer: 0,
        explain:
          "« Me at the zoo », 19 secondes, mise en ligne en avril 2005 par l’un des fondateurs.",
      },
      {
        question:
          "Sur mobile, plus de la moitié des visiteurs quittent une page qui met plus de 3 secondes à s’afficher.",
        options: ["Vrai", "Faux"],
        answer: 0,
        explain:
          "C’est une étude de Google. Voilà pourquoi je soigne autant la vitesse des sites.",
      },
      {
        question: "Le HTML est un langage de programmation.",
        options: ["Vrai", "Faux"],
        answer: 1,
        explain:
          "C’est un langage de balisage : il décrit le contenu d’une page, sans calculer ni décider.",
      },
    ],
    ends: [
      "0/3 ... Pas grave : repérer les bugs, c’est mon métier, pas le vôtre.",
      "1/3, un début d’instinct, je m’occupe du reste.",
      "2/3, pas mal du tout ! vous avez l’œil, et c’est ce qui compte.",
      "3/3. Vous maniez les mots comme moi le code.",
    ],
  },
];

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
    <svg
      aria-hidden="true"
      width="22"
      height="12"
      viewBox="0 0 22 12"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.4}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M1 6h19M15 1l5 5-5 5" />
    </svg>
  );
}

const ROUNDS_PER_GAME = 3;

/** Tire 3 questions au hasard dans la réserve du jeu. */
function pickRounds(game: Game) {
  const pool = [...game.rounds];
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  return pool.slice(0, ROUNDS_PER_GAME);
}

const nextLinkClass =
  "next-link inline-flex min-h-11 cursor-pointer items-center gap-2.5 text-[13px] uppercase tracking-[0.12em] text-ink";

/**
 * « Petite pause » : trois mini-jeux au choix (onglets), trois manches chacun.
 * La bonne réponse se fait entourer à la main, et le score final renvoie vers le contact.
 */
/** Petits textes de l'interface des jeux */
const ui = {
  fr: {
    choose: "Choisir un jeu",
    round: "Manche",
    nextGame: "Jeu suivant :",
    restart: "Rejouer depuis le début",
    talk: "On en parle ↗",
    seeScore: "Voir mon score",
  },
  en: {
    choose: "Choose a game",
    round: "Round",
    nextGame: "Next game:",
    restart: "Play again from the start",
    talk: "Let’s talk ↗",
    seeScore: "See my score",
  },
};

export function MiniGames({ lang = "fr" }: { lang?: Lang }) {
  const games = lang === "en" ? gamesEn : gamesFr;
  const t = ui[lang];
  const [gameIndex, setGameIndex] = useState(0);
  const [round, setRound] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  /* Premier rendu identique côté serveur, puis tirage au hasard dans le navigateur */
  const [rounds, setRounds] = useState<Round[]>(() =>
    games[0].rounds.slice(0, ROUNDS_PER_GAME),
  );
  useEffect(() => setRounds(pickRounds(games[0])), [games]);

  const game = games[gameIndex];
  const current = rounds[round];
  const answered = picked !== null;
  const isLastRound = round === rounds.length - 1;

  const startGame = (index: number) => {
    setGameIndex(index);
    setRounds(pickRounds(games[index]));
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

  const optionState = (index: number) =>
    answered && index === picked && index !== current.answer ? " is-wrong" : "";
  const hasNextGame = gameIndex < games.length - 1;

  return (
    <div className="flex flex-col gap-10 font-avenir">
      <div
        role="tablist"
        aria-label={t.choose}
        className="sd-rise flex flex-wrap gap-2"
      >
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
                isCurrent
                  ? "border-ink bg-ink text-sand"
                  : "border-rule text-ink-muted hover:border-ink hover:text-ink"
              }`}
            >
              <span className="text-xs">
                {String(index + 1).padStart(2, "0")}
              </span>
              {item.label}
            </button>
          );
        })}
      </div>

      <div className="sd-rise grid items-start gap-[clamp(32px,6vw,96px)] md:grid-cols-[5fr_7fr]">
        <div className="flex flex-col gap-5">
          <h2
            id="jeu-titre"
            className="text-[clamp(40px,5vw,72px)] font-semibold uppercase leading-[0.95] tracking-[-0.03em]"
          >
            {game.title[0]}
            <br />
            {game.title[1]}
          </h2>
          <p className="max-w-[420px] text-lg leading-relaxed text-ink-muted">
            {game.intro}
          </p>
          <p
            className="text-[13px] uppercase tracking-[0.08em] text-ink-muted"
            aria-live="polite"
          >
            {t.round} {Math.min(round + 1, rounds.length)} / {rounds.length} ·
            Score {score}
          </p>
        </div>

        {finished ? (
          <div
            className="flex flex-col items-start gap-6 border-t border-ink pt-7"
            aria-live="polite"
          >
            <p className="text-[clamp(56px,8vw,120px)] font-semibold leading-none tracking-[-0.04em]">
              {score}/{rounds.length}
            </p>
            <p className="max-w-[520px] text-xl leading-normal">
              {game.ends[score]}
            </p>
            {score === rounds.length && <GiftReward key={gameIndex} lang={lang} />}
            <div className="flex flex-wrap items-center gap-7">
              <button
                type="button"
                className={nextLinkClass}
                onClick={() => startGame(hasNextGame ? gameIndex + 1 : 0)}
              >
                {hasNextGame
                  ? `${t.nextGame} ${games[gameIndex + 1].label}`
                  : t.restart}
                <Arrow />
              </button>
              <a href="#contact" className={nextLinkClass}>
                {t.talk}
              </a>
            </div>
          </div>
        ) : (
          <div className="flex flex-col gap-6">
            {game.kind === "code" ? (
              <div className="overflow-hidden rounded-2xl border border-ink bg-[var(--game-code)]">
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
                        className={`game-line flex min-h-11 w-full items-center px-4.5 py-2 text-left transition-[background-color,padding] duration-300 enabled:cursor-pointer enabled:hover:bg-[var(--game-code-hover)] enabled:hover:pl-6.5${optionState(index)}`}
                      >
                        <span className="w-7 shrink-0 text-ink-soft">
                          {index + 1}
                        </span>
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
                <p className="text-[clamp(22px,2.2vw,30px)] font-semibold leading-snug">
                  {current.question}
                </p>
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
              <div
                className="flex flex-wrap items-end justify-between gap-5"
                aria-live="polite"
              >
                <p className="max-w-[520px] text-[17px] leading-normal">
                  <strong className="font-semibold">
                    {picked === current.answer ? game.right : game.wrong}
                  </strong>{" "}
                  {current.explain}
                </p>
                <button type="button" className={nextLinkClass} onClick={next}>
                  {isLastRound ? t.seeScore : game.next}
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
