import type { PostData } from "@/lib/blog";

const post: PostData = {
  slug: "securiser-analyseur-url-contre-ssrf",
  title: "Sécuriser un analyseur d'URL contre le SSRF",
  seoTitle: "Se protéger du SSRF dans un analyseur d'URL — Randy Code",
  description:
    "Un analyseur d'URL appelle n'importe quelle adresse côté serveur : c'est une surface SSRF. Validation, DNS rebinding, redirections et tests défensifs d'InfraLens.",
  date: "2026-08-10",
  updatedAt: "2026-12-12",
  category: "security",
  format: "technical",
  tags: ["sécurité", "SSRF", "InfraLens", "Node.js"],
  featured: true,
  relatedArticles: ["infralens-outil-open-source-analyse-performance-web"],
  coverImage: "/blog/securiser-analyseur-url-contre-ssrf.jpg",
  content: `
<p>InfraLens fait une chose simple en apparence : on lui donne une URL, il va la chercher côté serveur et l'analyse. C'est exactement la définition d'une surface SSRF (Server-Side Request Forgery) — le serveur exécute une requête réseau vers une destination entièrement choisie par le visiteur.</p>
<p>Cet article décrit les protections de <a href="/tools/infralens">InfraLens</a> telles qu'elles sont écrites dans son code aujourd'hui, avec leurs limites. Il ne prétend pas couvrir tous les cas de SSRF : il montre une défense en profondeur sur un cas précis, celui d'un outil qui doit pouvoir joindre des sites publics quelconques.</p>

<h2>La menace qu'on oublie facilement</h2>
<p>Un analyseur d'URL qui se contente d'appeler <code>fetch(url)</code> ira aussi bien chercher <code>https://exemple.com</code> qu'<code>http://localhost</code>, une adresse du réseau interne, ou un endpoint de métadonnées cloud. Le check a l'air neutre — « j'analyse ce que vous me donnez » — mais sans filtrage, c'est une sonde qui permet de faire parler le serveur sur son propre réseau, à la place de l'attaquant.</p>
<p>L'OWASP classe d'ailleurs le SSRF dans son Top 10 (A10:2021) et recommande une défense en plusieurs couches plutôt qu'un filtre unique. C'est la logique suivie ici.</p>

<h2>Étape 1 : normaliser et restreindre l'URL avant tout réseau</h2>
<p>Toute chaîne saisie passe par une seule fonction de normalisation, synchrone et sans accès réseau. Elle refuse :</p>
<ul>
  <li>tout protocole autre que <code>http:</code> et <code>https:</code> ;</li>
  <li>les URL contenant un identifiant ou un mot de passe ;</li>
  <li>tout port explicite autre que le port par défaut du protocole (80 ou 443), pour que l'outil ne puisse pas servir de scanner de ports.</li>
</ul>
<p>Le fragment est supprimé, et c'est le parseur d'URL du runtime qui canonise les notations alternatives : une adresse écrite en forme abrégée comme <code>127.1</code> est ramenée à son équivalent loopback avant d'être classifiée. Un test vérifie ce cas.</p>

<h2>Étape 2 : résoudre le DNS, puis classifier chaque adresse</h2>
<p>Pour un nom de domaine, les enregistrements A et AAAA sont résolus, puis <strong>chaque</strong> adresse obtenue est classifiée. Si une seule tombe dans une plage interdite, toute la cible est refusée — y compris quand le domaine renvoie un mélange d'adresses publiques et privées, un cas couvert par un test dédié.</p>
<p>La classification bloque, en IPv4 comme en IPv6 :</p>
<ul>
  <li>loopback, plages privées, link-local (où se trouve l'adresse de métadonnées cloud <code>169.254.169.254</code>), adresse non spécifiée, broadcast, multicast ;</li>
  <li>CGNAT et plages de documentation ou réservées (<code>0.0.0.0/8</code>, <code>240.0.0.0/4</code>, les blocs TEST-NET) ;</li>
  <li>les adresses IPv6 locales uniques, ainsi que les formes IPv4 encapsulées dans de l'IPv6, que la bibliothèque <code>ip-address</code> déballe avant de les juger.</li>
</ul>
<p>Une chaîne qui n'est pas une IP valide est refusée par défaut (<em>fail closed</em>) : en cas de doute, on bloque.</p>

<h2>Le piège du DNS rebinding</h2>
<p>Valider une IP une seule fois ne suffit pas. Un domaine peut répondre par une IP publique au moment de la validation, puis pointer vers une IP privée au moment de la connexion réelle. La vraie protection, c'est que la connexion se fasse exactement sur l'IP qui a été validée, sans laisser de fenêtre entre la vérification et la requête.</p>
<p>InfraLens épingle donc la connexion : le client HTTP reçoit un dispatcher dont la fonction de résolution est codée en dur sur l'IP validée. Le <code>Host</code> et le SNI TLS viennent toujours de l'URL, le serveur de destination voit donc bien le nom de domaine d'origine ; seule la destination TCP est figée.</p>
<pre><code>// Extrait simplifié du dispatcher épinglé
function pinnedDispatcher(ip: string): Agent {
  const family = ip.includes(":") ? 6 : 4;
  return new Agent({
    connect: {
      lookup: (_hostname, options, callback) => {
        if (options && typeof options === "object" &amp;&amp; "all" in options &amp;&amp; options.all) {
          callback(null, [{ address: ip, family }]);
        } else {
          callback(null, ip, family);
        }
      },
    },
  });
}</code></pre>
<p>Le détail du mode <code>all</code> n'est pas décoratif : le connecteur de Node peut demander plusieurs adresses d'un coup et attend alors un tableau plutôt qu'un triplet.</p>

<h2>Étape 3 : revalider chaque redirection</h2>
<p>Suivre une redirection sans la revalider rouvrirait exactement la faille qu'on vient de fermer : un site public peut répondre par un <code>302</code> vers une adresse interne. InfraLens ne laisse donc jamais le client HTTP suivre les redirections tout seul :</p>
<ul>
  <li>chaque saut repasse par la normalisation, la résolution DNS et la classification, sans réutiliser le résultat du saut précédent ;</li>
  <li>le nombre de sauts est plafonné à cinq, et une boucle de redirections est détectée ;</li>
  <li>une redirection vers un protocole interdit est refusée avant toute connexion.</li>
</ul>
<p>C'est plus de code à maintenir que de déléguer à <code>fetch</code>, et c'est un compromis assumé : la gestion native des redirections aurait contourné la validation.</p>

<h2>Étape 4 : limiter ce qu'on lit</h2>
<p>La réponse est lue en flux et la lecture s'interrompt dès que 2 Mo sont dépassés, au lieu de bufferiser sans limite. Le plafond s'applique au flux déjà décompressé : une petite réponse compressée qui se décompresserait en gigaoctets est donc coupée au même seuil.</p>
<p>Les erreurs de sécurité sont typées et chacune porte un message destiné à l'interface. Ce message n'inclut ni l'URL complète ni l'IP résolue, pour ne pas transformer un refus en canal d'information sur le réseau interne.</p>

<h2>Prouver le blocage plutôt que le supposer</h2>
<p>La partie la plus intéressante n'a pas été d'écrire le filtre, mais de le prouver. Les tests défensifs vérifient notamment que :</p>
<ul>
  <li>une cible loopback, une notation alternative (<code>127.1</code>), un loopback IPv6 entre crochets et une adresse de métadonnées cloud sont refusés sans qu'aucune connexion réseau ne soit tentée ;</li>
  <li>un domaine dont les adresses mêlent public et privé est refusé ;</li>
  <li>une redirection d'un site public vers une cible privée, ou vers un protocole interdit, est bloquée avant toute connexion à cette cible ;</li>
  <li>la limite de sauts est respectée ;</li>
  <li>la lecture d'un corps trop volumineux s'arrête sans tout charger en mémoire.</li>
</ul>
<p>La nuance est importante : on teste que le blocage se déclenche <em>avant</em> l'appel réseau, pas seulement que la réponse finale semble correcte. C'est la différence entre « ça a l'air protégé » et « c'est démontré ».</p>

<h2>Un piège Node peu documenté</h2>
<p>On ne peut pas passer un <em>dispatcher</em> construit avec le paquet <code>undici</code> standalone au <code>fetch</code> global de Node : les deux s'appuient sur des copies internes distinctes d'undici, incompatibles entre elles. Il faut utiliser le <code>fetch</code> exporté par <code>undici</code> lui-même, dispatcher et appel réseau sur la même instance du début à la fin. Le genre de piège qu'on ne découvre qu'en vérifiant le comportement réel, pas en relisant le code.</p>

<h2>Ce que ce dispositif ne prétend pas couvrir</h2>
<ul>
  <li>Il protège les requêtes d'InfraLens vers la cible choisie ; il ne remplace ni l'isolation réseau de l'hébergement ni un audit externe.</li>
  <li>La connexion est épinglée sur une seule des adresses validées : il n'y a pas de bascule automatique vers une autre adresse du même domaine.</li>
  <li>Il n'existe pas de liste blanche : l'outil doit pouvoir joindre n'importe quel site public, la défense repose donc sur l'interdiction des plages non publiques et non sur une liste de destinations autorisées.</li>
  <li>Le rate limiting (par IP) limite l'abus du service, mais n'est pas une protection SSRF à proprement parler.</li>
</ul>

<h2>Résultat</h2>
<p>Vérifié en conditions réelles : une cible légitime continue de s'analyser normalement, tandis qu'une tentative sur une adresse interne est rejetée proprement, avec un message clair, avant même qu'un seul des checks ne démarre — plus d'analyse partielle silencieusement trompeuse.</p>

<h2>Conclusion</h2>
<p>Toute application qui va chercher une URL fournie par un utilisateur doit traiter le SSRF comme une menace principale, dès la conception — pas comme un correctif qu'on ajoute une fois le produit déjà en ligne. C'est un des chantiers de sécurité les plus formateurs que j'ai menés sur <a href="/projects/infralens">InfraLens</a> : la logique est simple à énoncer, mais chaque raccourci qu'on se permet en cours de route rouvre la porte qu'on venait de fermer.</p>

<h2>Sources</h2>
<ul>
  <li><a href="https://owasp.org/Top10/A10_2021-Server-Side_Request_Forgery_%28SSRF%29/" target="_blank" rel="noopener noreferrer">OWASP Top 10 — A10:2021 Server-Side Request Forgery</a></li>
  <li><a href="https://cheatsheetseries.owasp.org/cheatsheets/Server_Side_Request_Forgery_Prevention_Cheat_Sheet.html" target="_blank" rel="noopener noreferrer">OWASP Cheat Sheet — Server-Side Request Forgery Prevention</a></li>
  <li><a href="https://owasp.org/www-community/attacks/Server_Side_Request_Forgery" target="_blank" rel="noopener noreferrer">OWASP — Server-Side Request Forgery</a></li>
</ul>
  `.trim(),
};

export default post;
