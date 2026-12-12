import type { PostData } from "@/lib/blog";

const post: PostData = {
  slug: "nextjs-16-recommencer-application-saas-zero",
  title: "Next.js 16 : pourquoi j'ai recommencé mon application SaaS de zéro",
  seoTitle: "Recommencer mon SaaS de zéro avec Next.js 16 — Randy Code",
  description:
    "La v1 de Liflow fonctionnait mais devenait trop complexe à maintenir. Pourquoi tout recommencer avec Next.js 16, les alternatives et les risques d'un reset.",
  date: "2025-12-10",
  updatedAt: "2026-12-12",
  category: "backend-architecture",
  format: "experience",
  tags: ["Next.js", "refactoring", "SaaS", "Liflow", "architecture"],
  relatedArticles: [
    "creer-application-saas-retour-experience-liflow",
    "liflow-refonte-souvenirs-familiaux",
  ],
  coverImage: "/blog/nextjs-16-recommencer-application-saas-zero.jpg",
  content: `
<p>La première version de Liflow fonctionnait. Mais elle était trop ambitieuse.</p>
<p>J'avais ajouté beaucoup de fonctionnalités, parfois par envie, parfois par curiosité, parfois parce que "ça pouvait être utile". Résultat : une application plus difficile à comprendre, plus lourde à maintenir, et moins intuitive que ce que j'avais en tête au départ.</p>

<h2>Le déclic : Next.js 16</h2>
<p>Le vrai déclic est venu quand Next.js 16 est sorti. Plutôt que de faire un énième refactoring partiel, je me suis posé une question simple : est-ce que j'aurais envie de maintenir cette application pendant des années dans cet état ?</p>
<p>La réponse était non. J'ai donc décidé de repartir de zéro. Pas un refactor, pas une migration progressive : un vrai reset.</p>

<h2>De quelle dette technique parle-t-on ?</h2>
<p>Ici, la dette technique n'est pas un bug précis. C'est l'accumulation de décisions qui rendent chaque modification plus coûteuse que la précédente : trop de concepts à garder en tête, des fonctionnalités ajoutées « au cas où », une architecture que je ne me voyais plus faire évoluer sereinement. L'application fonctionnait, mais elle coûtait de plus en plus cher à comprendre.</p>

<h2>Recommencer ou refactorer : les alternatives</h2>
<p>Réécrire de zéro n'est pas le réflexe à avoir par défaut. J'avais d'autres options sur la table : poursuivre un refactoring partiel, ou migrer progressivement vers la nouvelle version du framework. Ces approches ont un avantage réel : elles conservent ce qui marche déjà et évitent de refaire les mêmes erreurs.</p>
<p>Mais elles ne règlent pas un problème de périmètre. Migrer proprement une application trop ambitieuse donne une application trop ambitieuse, à jour. Dans mon cas, c'est le nombre de fonctionnalités et de concepts qui posait problème, pas seulement la manière de les écrire. C'est ce constat qui a fait pencher la balance.</p>

<h2>Les risques d'un reset</h2>
<p>Un reset a un coût que je ne veux pas minimiser. Je peux citer ceux que je vois en général, sans prétendre qu'ils se soient tous produits ici :</p>
<ul>
  <li>on perd des correctifs et des cas limites qu'on avait traités sans y penser ;</li>
  <li>on risque de reproduire d'anciennes erreurs sous une autre forme ;</li>
  <li>on immobilise du temps sans rien livrer de visible pendant la reconstruction ;</li>
  <li>on peut être tenté de tout réajouter « puisqu'on refait ».</li>
</ul>
<p>Ce dernier risque est celui que j'ai cherché à éviter en m'imposant une règle : ne rien ajouter qui ne soit pas utile presque tous les jours.</p>

<h2>Simplifier plutôt qu'ajouter</h2>
<p>L'objectif n'était pas d'ajouter de nouvelles fonctionnalités, mais de simplifier l'existant. Réduire le nombre de concepts, clarifier l'architecture, rendre le code plus lisible et plus évident à parcourir.</p>
<p>Sur la première version, certaines fonctionnalités allaient trop loin — la gestion des événements ou certaines idées autour de l'IA. Aujourd'hui, j'ai volontairement recentré Liflow sur l'essentiel : ce qui sert vraiment au quotidien.</p>
<p><em>Une fonctionnalité utile est une fonctionnalité qu'on utilise tous les jours, ou presque.</em></p>

<h2>Le résultat</h2>
<p>Le résultat est une application plus fluide, plus simple à comprendre, et surtout beaucoup plus agréable à maintenir. À l'heure actuelle, je serais parfaitement à l'aise à ne faire que des mises à jour de dépendances et de sécurité pendant longtemps. Liflow est stable, cohérente et utile telle qu'elle est.</p>

<h2>Ce que ce refactoring a changé</h2>
<p>Ce refactoring a aussi changé ma façon de travailler. Je prends plus de temps avant de coder. Je réfléchis davantage à l'architecture, à l'utilité réelle d'une fonctionnalité, et j'accepte beaucoup plus facilement de supprimer plutôt que d'ajouter.</p>

<h2>Et ensuite</h2>
<p>Ce reset n'a pas été la dernière étape : en mai 2026, j'ai aussi repensé le produit lui-même, dans <a href="/articles/liflow-refonte-souvenirs-familiaux">J'ai complètement repensé Liflow</a>. La version de départ, centrée sur les capsules, est décrite dans <a href="/articles/creer-application-saas-retour-experience-liflow">Créer une application SaaS de A à Z</a>.</p>

<h2>Conclusion</h2>
<p>Refaire Liflow de zéro m'a appris que la simplicité n'est pas un manque d'ambition, mais souvent un signe de maturité.</p>
  `.trim(),
};

export default post;
