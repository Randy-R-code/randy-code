import type { PostData } from "@/lib/blog";

const post: PostData = {
  slug: "separer-moteur-jeu-interface",
  title: "Pourquoi séparer le moteur d'un jeu de son interface",
  description:
    "Découvrez comment séparer les règles, la logique métier et l'interface d'un jeu pour faciliter les tests, la maintenance et le développement multiplateforme.",
  date: "2026-12-12",
  category: "game-development",
  format: "technical",
  tags: [
    "TypeScript",
    "architecture",
    "moteur de jeu",
    "React Native",
    "tests",
  ],
  featured: false,
  relatedArticles: ["publier-application-android-expo-google-play"],
  coverImage: "/blog/separer-moteur-jeu-interface.jpg",
  content: `
<p>Lorsqu'on commence à développer un jeu, il est tentant de construire simultanément les règles, les interactions et l'interface graphique. On crée un écran, on ajoute des boutons, on gère quelques états et on implémente progressivement les mécaniques directement dans les composants. Cette approche donne vite un résultat visible, mais elle devient une source de complexité à mesure que le jeu évolue.</p>
<p>En développant <a href="/games/as-it-should-be">As It Should Be</a>, puis <a href="/games/je-coinche">Je Coinche !</a>, j'ai fait un choix différent : séparer le moteur de jeu de son interface, jusqu'à leur consacrer des dépôts indépendants. Ce choix facilite les tests, garantit la cohérence des règles et permet à chaque partie du projet d'évoluer séparément.</p>

<h2>1. Qu'est-ce qu'un moteur de jeu ?</h2>
<p>Le terme « moteur de jeu » désigne souvent Unity, Unreal Engine ou Godot. Je l'utilise ici dans un autre sens : non pas un moteur graphique chargé du rendu et de la physique, mais un moteur de règles, c'est-à-dire un ensemble de fonctions et de structures de données qui définissent le fonctionnement du jeu.</p>
<p>Ce moteur peut notamment être responsable de l'initialisation d'une partie, de la représentation de son état, de la validation des actions, de l'application des règles, du calcul des scores et de la détermination du vainqueur. L'interface, elle, décide de la manière dont cet état est présenté au joueur et de la façon dont celui-ci interagit avec le jeu.</p>
<p>La distinction est fondamentale : le moteur définit ce qui est possible, l'interface définit comment ces possibilités sont présentées.</p>

<h2>2. Le problème d'une logique intégrée à l'interface</h2>
<p>Prenons un exemple volontairement simple : deux joueurs s'affrontent et marquent des points à tour de rôle. Une première implémentation avec React pourrait ressembler à ceci :</p>
<pre><code>function Game() {
  const [scores, setScores] = useState([0, 0]);
  const [currentPlayer, setCurrentPlayer] = useState(0);

  function play() {
    const nextScores = [...scores];
    nextScores[currentPlayer] += 10;
    setScores(nextScores);
    setCurrentPlayer((currentPlayer + 1) % 2);
  }

  return (
    &lt;button onClick={play}&gt;
      Jouer
    &lt;/button&gt;
  );
}</code></pre>
<p>Pour un prototype, cette approche peut parfaitement convenir. Mais que se passe-t-il lorsqu'on ajoute des conditions de victoire, plusieurs actions possibles, des pénalités, des variantes de règles ou un mode multijoueur ? Le composant devient responsable de l'affichage, des interactions, de l'état et des règles, et la logique métier dépend du cycle de vie de React.</p>
<p>Tester une règle peut alors nécessiter de monter un composant, modifier une mécanique touche plusieurs écrans, et réutiliser le jeu ailleurs devient difficile. Ce n'est pas React qui pose problème, mais la répartition des responsabilités.</p>

<h2>3. Représenter le jeu indépendamment de son interface</h2>
<p>La première étape consiste à définir un état de jeu qui ne dépend d'aucune bibliothèque graphique. TypeScript s'y prête bien. Reprenons l'exemple avec une représentation explicite de l'état :</p>
<pre><code>type PlayerId = 0 | 1;

type GameState = {
  scores: readonly [number, number];
  currentPlayer: PlayerId;
  winner: PlayerId | null;
};

type GameAction = {
  type: "SCORE";
  player: PlayerId;
};

const WINNING_SCORE = 100;

export function createGame(): GameState {
  return {
    scores: [0, 0],
    currentPlayer: 0,
    winner: null,
  };
}</code></pre>
<p>Ce modèle ne dépend ni de React, ni de React Native, ni d'aucune autre technologie d'interface. Il peut être manipulé dans une application mobile, un navigateur, un serveur ou un environnement de test, et ne contient aucune référence à un composant ou à une animation.</p>

<h3>Définir les actions autorisées</h3>
<p>Le moteur doit aussi déterminer si une action est valide :</p>
<pre><code>export function isLegalAction(
  state: GameState,
  action: GameAction,
): boolean {
  return (
    state.winner === null &&
    action.player === state.currentPlayer
  );
}</code></pre>
<p>Ici, un joueur ne peut agir que lorsque la partie est en cours et que c'est son tour. Pour un véritable jeu de cartes, cette fonction serait bien plus complexe : contrat en cours, cartes disponibles, obligations de jeu, actions précédentes. Mais le principe reste identique : la validation appartient au moteur.</p>

<h2>4. Utiliser des transitions d'état déterministes</h2>
<p>Une fois les actions définies, le moteur doit pouvoir les appliquer. Une approche consiste à utiliser une fonction qui reçoit un état et une action, puis retourne un nouvel état :</p>
<pre><code>export function applyAction(
  state: GameState,
  action: GameAction,
): GameState {
  if (!isLegalAction(state, action)) {
    throw new Error("Illegal action");
  }

  const scores: [number, number] = [
    state.scores[0],
    state.scores[1],
  ];

  scores[action.player] += 10;

  const winner =
    scores[action.player] >= WINNING_SCORE
      ? action.player
      : null;

  return {
    scores,
    winner,
    currentPlayer:
      winner !== null
        ? action.player
        : action.player === 0
          ? 1
          : 0,
  };
}</code></pre>
<p>Cette fonction ne modifie pas l'état précédent, elle retourne un nouvel état. Elle est aussi déterministe : à état et action identiques, le résultat est identique. Les tests sont plus simples, les comportements reproductibles, les erreurs plus faciles à isoler, et les transitions peuvent être exécutées côté serveur ou simulées sans interface.</p>
<p>Cela ne signifie pas que le jeu doit être dépourvu de hasard. La distribution des cartes ou la génération d'un niveau demandent de l'aléatoire, mais on peut le fournir au moteur de l'extérieur, par exemple un paquet déjà mélangé. L'objectif est de maîtriser les dépendances externes plutôt que de les disperser dans les règles.</p>

<h2>5. L'interface devient une couche de présentation</h2>
<p>Une fois le moteur isolé, React peut se concentrer sur ce pour quoi il est conçu :</p>
<pre><code>function Game() {
  const [state, dispatch] = useReducer(
    applyAction,
    undefined,
    createGame,
  );

  const action: GameAction = {
    type: "SCORE",
    player: state.currentPlayer,
  };

  return (
    &lt;button
      disabled={!isLegalAction(state, action)}
      onClick={() =&gt; dispatch(action)}
    &gt;
      Jouer
    &lt;/button&gt;
  );
}</code></pre>
<p>Le composant ne calcule plus les scores et ne détermine plus la victoire : il transmet une intention au moteur, puis affiche le résultat. Dans une application React Native, le même moteur peut être utilisé avec d'autres composants, sans toucher aux règles.</p>
<p>L'interface garde ses propres responsabilités : animations, sons, sélection visuelle, navigation, accessibilité. Il ne faut pas chercher à déplacer toute la logique dans le moteur : un état purement visuel, comme l'ouverture d'un panneau ou la sélection temporaire d'une carte, n'a rien à y faire.</p>

<h2>6. Tester les règles sans lancer le jeu</h2>
<p>L'un des principaux avantages de cette architecture est de tester les mécaniques indépendamment de l'application. Mes moteurs utilisent <code>bun test</code> ; l'exemple suivant fonctionne à l'identique avec Vitest, il suffit de changer l'import.</p>
<pre><code>import { describe, expect, it } from "bun:test";

import { applyAction, createGame } from "./engine";

describe("game engine", () =&gt; {
  it("awards points to the current player", () =&gt; {
    const state = createGame();
    const nextState = applyAction(state, {
      type: "SCORE",
      player: 0,
    });
    expect(nextState.scores).toEqual([10, 0]);
    expect(nextState.currentPlayer).toBe(1);
    expect(state.scores).toEqual([0, 0]);
  });

  it("rejects an action played out of turn", () =&gt; {
    expect(() =&gt;
      applyAction(createGame(), {
        type: "SCORE",
        player: 1,
      }),
    ).toThrow("Illegal action");
  });

  it("ends the game when the target is reached", () =&gt; {
    const state = {
      ...createGame(),
      scores: [90, 0] as const,
    };
    const nextState = applyAction(state, {
      type: "SCORE",
      player: 0,
    });
    expect(nextState.winner).toBe(0);
  });
});</code></pre>
<p>Ces tests ne nécessitent ni navigateur, ni émulateur Android, ni serveur : ils vérifient uniquement le comportement du jeu. Avec un moteur plus complexe, on peut aussi écrire des scénarios complets et des simulations de parties, et vérifier des propriétés qui doivent rester vraies tout au long d'une partie. Dans un jeu de cartes, par exemple :</p>
<ul>
  <li>une carte ne peut pas appartenir simultanément à deux joueurs ;</li>
  <li>une carte déjà jouée ne peut pas être rejouée ;</li>
  <li>une action illégale ne doit pas modifier l'état ;</li>
  <li>une partie terminée ne doit plus accepter d'actions de jeu.</li>
</ul>
<p>Ces tests ne remplacent pas les tests d'intégration ou ceux de l'interface : ils vérifient chaque responsabilité au niveau approprié.</p>

<h2>7. Le cas d'As It Should Be</h2>
<p>As It Should Be, un puzzle de logique, est le premier de mes deux jeux pour lequel j'ai adopté cette organisation. Son moteur déterministe vit dans son propre dépôt et regroupe la simulation, le format des niveaux et un solveur. Il est traité comme un projet logiciel à part entière, avec son versionnement et ses tests, plutôt que comme des fonctions internes à l'application mobile.</p>
<p>L'intérêt s'est vite vérifié : le même moteur est aussi utilisé par un outil interne de création de niveaux, qui n'a rien à voir avec l'application mobile. Sans cette séparation, il aurait fallu extraire les règles de l'interface au moment de les réutiliser, ou les dupliquer.</p>
<p>Une modification graphique ne demande pas de toucher au moteur, et une évolution des règles peut être développée et vérifiée sans l'interface. La frontière entre mécaniques et représentation devient explicite.</p>

<h2>8. Le cas de Je Coinche !</h2>
<p>La coinche est un exemple particulièrement parlant. Les règles sont nombreuses et interdépendantes : enchères et contrats, choix de l'atout, obligations de fournir, couper ou surcouper, détermination du vainqueur d'un pli, calcul des points, contrats spéciaux, annonces. L'interface doit aider le joueur à comprendre ces règles, mais elle ne doit pas être responsable de leur application.</p>
<p>J'ai retenu deux dépôts : le moteur TypeScript (règles, types, transitions et tests) d'un côté, et l'application Expo avec son interface React Native et son backend Convex de l'autre. Le moteur ne dépend ni de React Native, ni d'Expo, ni de Convex, ce qui permet de travailler sur les règles sans lancer l'application ni configurer un backend. Il est testé avec des tests unitaires, des scénarios et des simulations de parties.</p>

<h3>Déterminer les cartes jouables</h3>
<p>Lorsqu'un joueur doit jouer une carte, l'interface a besoin de savoir lesquelles sont autorisées. Une API de moteur peut exposer une fonction de ce type :</p>
<pre><code>const legalCards = getLegalCards(state, playerId);</code></pre>
<p>L'interface utilise ce résultat pour adapter l'affichage de la main : désactiver certaines cartes, proposer une aide contextuelle, expliquer pourquoi une action est interdite. Mais elle n'a pas besoin de réimplémenter les obligations de jeu. Cette fonction illustre le type de contrat que peut exposer un moteur de règles ; ce n'est pas un extrait du code de Je Coinche !.</p>
<p>La distinction compte : une même règle ne devrait pas être réécrite dans plusieurs composants, au risque de produire des comportements contradictoires.</p>

<h2>9. Un avantage supplémentaire pour le multijoueur</h2>
<p>Dans un jeu multijoueur, il ne suffit plus de vérifier qu'une action est autorisée sur l'appareil du joueur. Un client peut être modifié, envoyer une requête inattendue ou travailler sur un état obsolète : il ne doit pas être la source de vérité. Une architecture possible repose sur un serveur faisant autorité :</p>
<ol>
  <li>le joueur effectue une action depuis son interface ;</li>
  <li>le client transmet cette intention au serveur ;</li>
  <li>le serveur identifie le joueur et vérifie ses autorisations ;</li>
  <li>le moteur valide l'action à partir de l'état officiel ;</li>
  <li>le serveur applique et enregistre la transition ;</li>
  <li>les clients reçoivent leur nouvel état autorisé.</li>
</ol>
<p>Dans l'architecture de Je Coinche !, Convex assure la persistance et la synchronisation, tandis que le moteur indépendant porte les règles. Le backend orchestre les opérations, le moteur détermine leur validité.</p>
<p>Partager un moteur entre le client et le serveur ne signifie pas partager tout l'état du jeu. Dans un jeu de cartes, chaque joueur ne doit recevoir que les informations auxquelles il a accès : les cartes des adversaires restent côté serveur tant qu'elles ne sont pas révélées. Il faut donc distinguer l'état complet utilisé par le moteur de la représentation filtrée transmise à chaque joueur. Le client peut valider localement ce qu'il connaît, mais le serveur reste responsable de la validation définitive.</p>

<h2>10. Faut-il créer un dépôt séparé ?</h2>
<p>Non. La séparation des responsabilités compte plus que l'organisation des fichiers. Trois approches sont courantes.</p>
<p>Un <strong>dossier dédié dans l'application</strong> convient aux petits jeux et aux prototypes : il isole les règles sans gestion de packages supplémentaire.</p>
<pre><code>src/
├── engine/
│   ├── rules.ts
│   ├── state.ts
│   ├── actions.ts
│   └── engine.test.ts
└── components/</code></pre>
<p>Un <strong>package dans un monorepo</strong> facilite le partage du moteur entre plusieurs applications, avec un environnement de développement commun et la possibilité de modifier le moteur et ses consommateurs en même temps.</p>
<pre><code>apps/
└── mobile/

packages/
└── game-core/</code></pre>
<p>Un <strong>dépôt indépendant</strong> donne au moteur son propre historique, ses tests et son versionnement. C'est l'approche que j'ai retenue pour mes deux jeux : le moteur est privé, jamais publié sur npm, et installé depuis son dépôt Git à une version épinglée. Elle le traite comme une dépendance autonome, au prix de contraintes supplémentaires : gestion des versions, compatibilité entre les deux dépôts et coordination des modifications.</p>
<p>Il n'existe pas de structure universelle. Le bon choix dépend de la taille du projet, de la complexité des règles et du degré d'indépendance recherché.</p>

<h2>11. Les limites de cette architecture</h2>
<p>Séparer le moteur de l'interface ne résout pas tous les problèmes de conception, et une abstraction trop ambitieuse peut rendre un projet inutilement complexe. Pour un jeu très simple, plusieurs packages, des interfaces génériques et une infrastructure de publication peuvent représenter plus de travail que les mécaniques elles-mêmes.</p>
<p>Il faut aussi éviter de construire prématurément un moteur censé gérer tous les jeux possibles : un moteur conçu pour la coinche n'a pas besoin de gérer les échecs, le poker ou un jeu de plateforme. La réutilisation la plus intéressante concerne souvent les principes d'architecture plutôt que le code.</p>
<p>Enfin, certains jeux ont des contraintes de rendu, de physique ou de temps réel que des transitions immuables ne résolvent pas. L'objectif reste une séparation adaptée au produit, sans transformer chaque projet en exercice d'architecture.</p>

<h2>Conclusion</h2>
<p>Séparer le moteur d'un jeu de son interface demande un peu plus de réflexion au début. Mais lorsque les règles se complexifient, cette séparation garde l'architecture lisible, permet de tester les mécaniques indépendamment et limite les dépendances entre les parties du produit. Il n'est pas indispensable de créer un dépôt dès le premier jour : un simple module TypeScript bien isolé est un excellent point de départ.</p>
<p>L'essentiel est de définir clairement les responsabilités. Le moteur sait comment le jeu fonctionne, l'interface sait comment le présenter, et chacun peut évoluer sans imposer inutilement ses contraintes à l'autre. Pour la partie publication de ces jeux sur mobile, j'ai détaillé les étapes dans <a href="/articles/publier-application-android-expo-google-play">mon guide pour publier une application Android avec Expo et Google Play</a>.</p>

<h2>Ressources complémentaires</h2>
<ul>
  <li><a href="https://www.typescriptlang.org/docs/">TypeScript : documentation officielle</a> ;</li>
  <li><a href="https://react.dev/reference/react/useReducer">React : useReducer</a> ;</li>
  <li><a href="https://bun.sh/docs/cli/test">Bun : exécuteur de tests</a> ;</li>
  <li><a href="https://vitest.dev/guide/">Vitest : guide de démarrage</a> ;</li>
  <li><a href="https://docs.convex.dev/functions/mutation-functions">Convex : mutations</a>.</li>
</ul>
<p>Mes jeux mobiles : <a href="/games/as-it-should-be">As It Should Be</a> et <a href="/games/je-coinche">Je Coinche !</a> (bientôt disponible).</p>
  `.trim(),
};

export default post;
