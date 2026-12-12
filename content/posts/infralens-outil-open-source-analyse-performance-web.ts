import type { PostData } from "@/lib/blog";

const post: PostData = {
  slug: "infralens-outil-open-source-analyse-performance-web",
  title:
    "InfraLens : concevoir un outil open source d'inspection technique de sites web",
  seoTitle: "InfraLens : concevoir un outil open source — Randy Code",
  description:
    "Retour sur la conception d'InfraLens, outil open source d'inspection technique de sites : philosophie, périmètre actuel, choix d'architecture et limites assumées.",
  date: "2026-01-08",
  updatedAt: "2026-12-12",
  category: "open-source-tooling",
  format: "experience",
  tags: ["InfraLens", "open source", "outils développeur", "performance web"],
  relatedArticles: [
    "securiser-analyseur-url-contre-ssrf",
    "construire-moins-de-projets-vraiment-utiles",
  ],
  coverImage: "/blog/infralens-outil-open-source-analyse-performance-web.jpg",
  content: `
<p>Construire les outils dont j'ai moi-même besoin — c'est devenu une habitude. Avec InfraLens, je voulais un outil open source que j'utilise tous les jours pour améliorer mes apps, sans dépendre de sites externes que je ne maîtrise pas.</p>

<h2>Un outil utile, pensé par besoin réel</h2>
<p>J'avais envie d'un outil que je puisse utiliser tout de suite, sans friction : pas de clés API, pas de configuration compliquée, pas de compte à créer. Juste un outil clair, mesurable, simple à prendre en main.</p>
<p>Il existe déjà plein de services qui font des analyses plus complètes, plus exhaustives, plus "power user". Mais je voulais quelque chose de rapide, lisible, et intégrable facilement dans mon flux de travail quotidien. C'est dans cette logique qu'InfraLens est né.</p>

<h2>Pour les devs, pas pour la vitrine</h2>
<p>InfraLens n'a pas été pensé pour une audience vague ou pour impressionner. Il a été pensé pour les développeurs, ceux qui veulent voir des choses précises sans passer par une interface lourde ou un tunnel d'inscription.</p>
<p>Le setup est volontairement minimal :</p>
<ul>
  <li>pas de clé à générer</li>
  <li>pas d'authentification</li>
  <li>pas de quoi mémoriser</li>
</ul>
<p>Juste une URL, une analyse, et une lecture claire des points qui comptent.</p>

<h2>Où en est InfraLens aujourd'hui</h2>
<p>Cet article a été écrit en janvier, et le périmètre d'InfraLens a évolué depuis. Il est aujourd'hui bien plus large qu'une simple lecture de performance : il exécute <strong>20 checks indépendants répartis en 6 catégories</strong> : HTTP et sécurité, réseau et DNS, infrastructure, structure du site, métadonnées et stack, signaux de performance. La performance n'est donc plus qu'une catégorie parmi six.</p>
<p>Chaque check renvoie un statut, un score pondéré contribue à une note globale de A à E, et les résultats s'exportent en JSON ou en Markdown. On peut aussi comparer deux analyses ; l'historique des dix dernières analyses est conservé uniquement dans le navigateur. L'outil est <a href="/tools/infralens">utilisable directement sur le site</a>, sans compte ni clé API.</p>

<h2>Comment il est construit</h2>
<ul>
  <li>Chaque check est un module indépendant et testable, exécuté avec un timeout de 8 secondes : l'échec d'un check n'interrompt pas les autres.</li>
  <li>Les checks tournent via un pool à concurrence bornée côté serveur, jusqu'à six simultanément.</li>
  <li>L'analyse est passive : lecture de ce qu'un site expose publiquement, aucune exploitation et aucun scan intrusif.</li>
  <li>Un rate limiting par IP protège le service et les résolveurs DNS.</li>
</ul>
<p>Comme l'outil va chercher des adresses saisies par des visiteurs, il a fallu traiter sérieusement le risque d'abus côté serveur : c'est le sujet de <a href="/articles/securiser-analyseur-url-contre-ssrf">Sécuriser un analyseur d'URL contre le SSRF</a>.</p>

<h2>Un exemple réel : analyser randy-code.dev</h2>
<p>Pour montrer ce que donne l'outil, j'ai analysé ce site le 12 décembre 2026. Le résultat global : <strong>94/100, note A</strong>. Voici le détail par catégorie :</p>

<div class="table-wrap">
<table>
  <thead>
    <tr>
      <th scope="col">Catégorie</th>
      <th scope="col">Score</th>
    </tr>
  </thead>
  <tbody>
    <tr><th scope="row">HTTP et sécurité</th><td>39/45</td></tr>
    <tr><th scope="row">Réseau et DNS</th><td>10/10</td></tr>
    <tr><th scope="row">Structure du site</th><td>11/11</td></tr>
    <tr><th scope="row">Métadonnées et stack</th><td>17/17</td></tr>
    <tr><th scope="row">Signaux de performance</th><td>13/13</td></tr>
  </tbody>
</table>
</div>

<p>La catégorie Infrastructure n'entre pas dans le score : elle est informative. Les points qui valent la peine d'être lus dans ce rapport :</p>
<ul>
  <li><strong>Le seul avertissement</strong> concerne les en-têtes de sécurité HTTP : un en-tête recommandé est présent mais jugé faible. L'outil l'indique avec une recommandation, ce qui permet de savoir par où commencer.</li>
  <li><strong>Deux checks restent « inconclusive »</strong> : DKIM et DNSSEC. Pour DKIM, l'outil ne trouve rien parmi les sélecteurs courants, ce qui ne prouve pas son absence, puisque le sélecteur est choisi par celui qui configure la messagerie. Pour DNSSEC, l'outil n'a pas de résolveur compatible et préfère ne pas conclure plutôt que d'inventer un verdict.</li>
  <li><strong>La détection de pare-feu ou CDN</strong> reste prudente : les en-têtes suggèrent que Vercel est en frontal, sans que ce soit présenté comme une détection confirmée.</li>
</ul>
<p>C'est le principe que je tiens à garder : un résultat honnête vaut mieux qu'un score flatteur. Ce rapport est un instantané daté ; les scores évoluent avec le site et avec le modèle de notation de l'outil.</p>

<h2>Le choix du simple plutôt que du parfait</h2>
<p>Je n'ai jamais cherché à faire quelque chose de parfait ou de complet à 100 %. Ce n'est ni un scanner universel, ni une plateforme complète d'audit. Ce qui n'existe pas dans InfraLens ne manque pas — parce qu'il n'a jamais été nécessaire pour mon usage quotidien.</p>
<p>Aller au plus simple : ça rend l'outil plus rapide, ça réduit les surfaces de bugs, ça rend les résultats faciles à lire et à comprendre.</p>
<p>Les limites sont donc assumées. InfraLens n'est pas un scanner de sécurité certifié, ni un outil de pentest, ni une plateforme de monitoring : il donne une vue lisible de la configuration technique publique d'un site, et c'est tout.</p>

<h2>Un outil utilisé au quotidien</h2>
<p>Personnellement, j'utilise InfraLens souvent pour vérifier l'état des performances de mes sites, repérer rapidement des points d'optimisation, et avoir une lecture immédiate des métriques qui comptent.</p>
<p>Ce n'est pas une analyse complète, mais c'est une lecture fiable, rapide et accessible. Si InfraLens disparaissait demain, ce que je regretterais vraiment, ce serait la possibilité de voir les points essentiels sans naviguer dans des interfaces plus lourdes ou des dashboards complexes.</p>

<h2>Ce que ce projet dit de ma façon de travailler</h2>
<p>InfraLens est cohérent avec mon approche pragmatique, mon goût pour la simplicité utile, et ma volonté de maîtriser mes outils. Comme avec Liflow, l'idée n'est pas de faire "un produit pour tous", mais de créer quelque chose qui répond vraiment à un besoin concret que je vis quotidiennement.</p>
<p>C'est peut-être pour ça que je préfère des outils qui ne demandent pas de configuration lourde, produisent des résultats lisibles rapidement, et restent simples à maintenir.</p>

<h2>Conclusion</h2>
<p>InfraLens a été conçu pour me servir d'abord, et seulement ensuite pour être partagé et utilisé par d'autres développeurs. Il illustre une philosophie qui m'est chère : la simplicité utile plutôt que la sophistication inutile.</p>
<p>Pour moi, un bon outil est celui que l'on utilise sans friction, qui donne de la clarté sans bruit, et que l'on retrouve instinctivement dans sa boîte à outils.</p>
  `.trim(),
};

export default post;
