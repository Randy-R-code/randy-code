import type { PostData } from "@/lib/blog";

const post: PostData = {
  slug: "publier-application-android-expo-google-play",
  title: "Publier sa première application Android avec Expo et Google Play",
  description:
    "De la compilation Android à la mise en production sur Google Play : configuration Expo, signature, tests fermés et préparation de la publication.",
  date: "2026-12-12",
  category: "mobile-development",
  format: "guide",
  tags: ["React Native", "Expo", "EAS", "Android", "Google Play"],
  featured: true,
  relatedArticles: ["separer-moteur-jeu-interface"],
  coverImage: "/blog/publier-application-android-expo-google-play.jpg",
  content: `
<p>Développer une application mobile et la publier sont deux exercices différents. Pendant le développement, on se concentre sur les fonctionnalités, l'architecture et l'expérience utilisateur. Au moment de distribuer le produit, de nouvelles questions apparaissent : signature, permissions, confidentialité, tests et validation.</p>
<p>Ma première application publiée sur Google Play est <a href="/projects/nativeprobe">NativeProbe</a>, un playground open source pour explorer les capacités d'un appareil. Flonexa, Kidarys, Nymelya et le jeu <a href="/games/as-it-should-be">As It Should Be</a> ont suivi. <a href="/games/je-coinche">Je Coinche !</a> entrera bientôt en test fermé. Ces produits répondent à des besoins très différents, pourtant la chaîne de distribution Android repose sur les mêmes grandes étapes.</p>
<p>Dans ce guide, je pars d'une application React Native avec Expo déjà fonctionnelle pour expliquer comment préparer sa première publication sur Google Play.</p>

<h2>1. Anticiper la publication</h2>
<p>Le processus comprend trois grands chantiers : préparer et compiler l'application, configurer sa présence sur Google Play, puis tester et soumettre une version publique. Ils peuvent avancer en parallèle. Inutile d'attendre le dernier build pour rédiger une politique de confidentialité ou recruter des testeurs.</p>
<p>Vous aurez besoin d'un compte Expo, d'un compte développeur Google Play (25 dollars américains de frais d'inscription uniques), d'un SDK Expo compatible avec les exigences Android et idéalement d'un appareil physique. Prévoyez aussi les vérifications d'identité demandées lors de l'ouverture du compte.</p>
<p>Depuis le 31 août 2026, Google Play exige que les nouvelles applications pour smartphones et leurs mises à jour ciblent au moins Android 16 (API 36). Le niveau cible (<code>targetSdkVersion</code>) ne doit pas être confondu avec la version minimale supportée (<code>minSdkVersion</code>). Vérifiez les <a href="https://support.google.com/googleplay/android-developer/answer/11926878">exigences officielles</a> et la compatibilité de votre SDK avant de compiler.</p>

<h2>2. Préparer la configuration Expo</h2>
<p>Une application qui fonctionne dans Expo Go n'est pas nécessairement prête pour la production. Testez également un véritable build natif.</p>
<p>Voici un exemple générique de configuration <code>app.json</code> :</p>
<pre><code>{
  "expo": {
    "name": "My App",
    "slug": "my-app",
    "version": "1.0.0",
    "icon": "./assets/icon.png",
    "android": {
      "package": "com.example.myapp",
      "versionCode": 1,
      "adaptiveIcon": {
        "foregroundImage": "./assets/adaptive-icon.png",
        "backgroundColor": "#FFFFFF"
      }
    }
  }
}</code></pre>
<p>Choisissez soigneusement <code>android.package</code> : changer cet identifiant après publication revient à créer une autre application. <code>version</code> correspond à la version publique, tandis que <code>versionCode</code> identifie les builds Android successifs.</p>

<h3>Séparer les environnements</h3>
<p>Une application de développement ne devrait pas manipuler les données réelles de production. Cette distinction est particulièrement importante pour des produits comme <a href="/projects/kidarys">Kidarys</a> et <a href="/projects/nymelya">Nymelya</a>.</p>
<pre><code>const apiUrl = process.env.EXPO_PUBLIC_API_URL;

if (!apiUrl) {
  throw new Error("Missing API URL");
}

export const config = { apiUrl };</code></pre>
<p>Les variables <code>EXPO_PUBLIC_</code> sont intégrées au code distribué : n'y placez jamais de secrets serveur. Configurez les valeurs propres à chaque environnement dans EAS.</p>

<h3>Examiner les permissions</h3>
<p>Vérifiez les permissions réellement présentes dans le build final, y compris celles introduites par les dépendances natives. Nymelya propose par exemple l'enregistrement d'histoires audio, alors qu'un puzzle comme <a href="/games/as-it-should-be">As It Should Be</a> répond à d'autres besoins. Ne demandez que les accès nécessaires et testez aussi le refus d'une permission.</p>
<p>NativeProbe m'a donné un exemple concret. <code>expo-sensors</code> ajoute automatiquement la permission <code>ACTIVITY_RECOGNITION</code>, liée au podomètre, alors que l'application n'utilise pas ce module. Sa présence dans le manifeste imposait de remplir une déclaration « applications de santé » sur Google Play. Je l'ai retirée avec un plugin de fusion de manifeste, et la déclaration est devenue inutile.</p>

<h2>3. Configurer EAS Build</h2>
<p>Installez EAS CLI, authentifiez-vous et initialisez le projet :</p>
<pre><code>npm install --global eas-cli
eas login
eas build:configure</code></pre>
<p>Une configuration <code>eas.json</code> possible est la suivante :</p>
<pre><code>{
  "cli": { "appVersionSource": "remote" },
  "build": {
    "development": {
      "developmentClient": true,
      "distribution": "internal",
      "environment": "development"
    },
    "preview": {
      "distribution": "internal",
      "environment": "preview",
      "android": { "buildType": "apk" }
    },
    "production": {
      "environment": "production",
      "autoIncrement": true,
      "android": { "buildType": "app-bundle" }
    }
  },
  "submit": {
    "production": {
      "android": { "track": "internal" }
    }
  }
}</code></pre>
<p>Pour le profil de développement, installez également <code>expo-dev-client</code> avec <code>npx expo install expo-dev-client</code>.</p>
<div class="table-wrap">
<table>
  <thead>
    <tr>
      <th scope="col">Profil</th>
      <th scope="col">Usage</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Development</td>
      <td>Client natif personnalisé pour développer</td>
    </tr>
    <tr>
      <td>Preview</td>
      <td>APK installable directement pour vérifier le produit</td>
    </tr>
    <tr>
      <td>Production</td>
      <td>AAB destiné à Google Play</td>
    </tr>
  </tbody>
</table>
</div>
<p>J'utilise <code>autoIncrement</code> pour automatiser la progression du numéro interne Android. La version publique reste gérée séparément. Si une application possède déjà des builds publiés, initialisez la version distante à partir du dernier numéro utilisé avant d'activer cette stratégie.</p>
<p>Pour un exemple réel et minimal, le dépôt public de NativeProbe contient son <a href="https://github.com/Randy-R-code/nativeprobe/blob/main/eas.json"><code>eas.json</code></a> : un profil preview en APK et un profil production en AAB avec <code>autoIncrement</code>.</p>

<h2>4. Compiler et signer l'application</h2>
<p>Un APK est installable directement sur un appareil. Un AAB (Android App Bundle) est destiné à Google Play, qui génère les APK adaptés aux appareils des utilisateurs.</p>
<pre><code># Installable preview
eas build --platform android --profile preview

# Store bundle
eas build --platform android --profile production</code></pre>
<p>Selon les projets et les besoins, j'utilise plusieurs méthodes de compilation. Pour débuter, le cloud EAS évite une partie de la configuration native. Une compilation locale est aussi possible sur un environnement compatible :</p>
<pre><code>eas build --platform android --profile production --local</code></pre>
<p>Cette méthode nécessite notamment les outils Android et Java adaptés. Android Studio ou Gradle constituent d'autres possibilités pour les projets disposant de leur configuration native.</p>

<h3>Comprendre la signature</h3>
<p>EAS peut gérer les identifiants de signature Android. Avec Google Play App Signing, distinguez la clé d'importation, qui signe le bundle envoyé, de la clé de signature utilisée pour les APK distribués par Google. Protégez les identifiants, conservez les sauvegardes nécessaires et ne les versionnez jamais dans Git.</p>

<h2>5. Créer la fiche Google Play</h2>
<p>Dans Google Play Console, créez votre application, choisissez sa langue principale, son type (application ou jeu) et son modèle gratuit ou payant.</p>
<p>Préparez les éléments suivants :</p>
<div class="table-wrap">
<table>
  <thead>
    <tr>
      <th scope="col">Élément</th>
      <th scope="col">Format</th>
    </tr>
  </thead>
  <tbody>
    <tr><td>Nom</td><td>30 caractères maximum</td></tr>
    <tr><td>Description courte</td><td>80 caractères maximum</td></tr>
    <tr><td>Description complète</td><td>4 000 caractères maximum</td></tr>
    <tr><td>Icône</td><td>512 × 512 px</td></tr>
    <tr><td>Visuel promotionnel</td><td>1 024 × 500 px</td></tr>
    <tr><td>Captures</td><td>Écrans représentatifs du produit</td></tr>
  </tbody>
</table>
</div>
<p>Les captures doivent expliquer la valeur du produit. Un briefing sportif comme <a href="/projects/flonexa">Flonexa</a>, une application familiale ou un jeu de cartes ne se présentent pas de la même façon.</p>
<p>J'utilise une approche hybride pour les captures : manuelles et automatisées. Nymelya dispose notamment de scripts dédiés aux captures Android et iOS. L'automatisation réduit les tâches répétitives, sans empêcher de choisir manuellement les situations les plus représentatives.</p>
<p>Distinguez les langues prises en charge par l'application, les traductions de la fiche et les pays de distribution. Pour Nymelya, j'ai choisi de privilégier les pays francophones au lancement, en cohérence avec le catalogue d'histoires.</p>

<h2>6. Préparer les déclarations et la confidentialité</h2>
<p>Google examine aussi le public, le contenu et les données du produit. Préparez ces éléments dès la conception :</p>
<ul>
  <li><strong>Confidentialité :</strong> une politique publique accessible depuis la fiche et l'application, décrivant les traitements réels ;</li>
  <li><strong>Sécurité des données :</strong> déclarez les pratiques de collecte et de partage, y compris celles des SDK tiers. L'absence de publicité ne signifie pas l'absence de collecte ;</li>
  <li><strong>Suppression de compte :</strong> si la création de compte est proposée dans l'application, prévoyez une demande de suppression depuis l'application et depuis une ressource web externe ;</li>
  <li><strong>Accès pour la validation :</strong> fournissez des instructions ou des identifiants de démonstration lorsque certaines fonctionnalités sont protégées ;</li>
  <li><strong>Public et contenu :</strong> renseignez le public cible, la classification et les publicités éventuelles. Les règles Families peuvent s'appliquer lorsque des enfants font partie du public cible.</li>
</ul>
<p>Le point sur les SDK tiers n'est pas théorique. Sur l'un de mes produits, Google Play a signalé une déclaration incorrecte : un SDK de paiement embarqué envoyait des identifiants d'appareil dès le lancement, alors que le produit n'en avait pas besoin. J'ai préféré retirer le SDK plutôt que de déclarer cette collecte.</p>
<p>Dans <a href="/games/je-coinche">Je Coinche !</a>, le compte est facultatif et permet notamment de retrouver ses statistiques. Le mode invité ne dispense pas de prévoir la suppression pour les personnes qui créent un compte.</p>

<h2>7. Importer le premier AAB</h2>
<p>Je privilégie l'import manuel dans Google Play Console. Téléchargez le bundle de production, créez une version sur la piste de test interne, importez le fichier et vérifiez les informations affichées avant de déployer le test.</p>
<p>EAS Submit est une alternative pour automatiser l'envoi. Configurez d'abord le compte de service Google et ses autorisations, puis utilisez :</p>
<pre><code>eas submit --platform android --profile production</code></pre>
<p>La <a href="https://docs.expo.dev/submit/android/">documentation Expo</a> indique que cette méthode peut également servir pour une première soumission. Le profil présenté plus haut cible le test interne, pas la production. Un fichier importé ne signifie pas que l'application est publiée : les tâches de configuration et les validations restent nécessaires.</p>

<h2>8. Tester avant la production</h2>
<p>Google Play distingue le test interne, le test fermé, le test ouvert et la production. Leur disponibilité dépend notamment du statut du compte et de l'application.</p>
<p>Le test interne permet de vérifier l'installation réelle, les permissions, l'authentification, les connexions au backend et les mises à jour. Testez au minimum les parcours essentiels et les situations d'erreur.</p>
<p>Pour les comptes développeur personnels créés après le 13 novembre 2023, Google impose actuellement un test fermé avec au moins 12 testeurs inscrits pendant 14 jours consécutifs avant de pouvoir demander l'accès à la production. Consultez les <a href="https://support.google.com/googleplay/android-developer/answer/14151465">conditions applicables</a>. Pour NativeProbe, ce test fermé, les délais et les déclarations ont demandé presque autant de temps que le code lui-même.</p>
<p>Communiquez aux testeurs le lien d'inscription au programme et celui du téléchargement. Ils doivent utiliser un compte Google autorisé. Recueillez leurs retours au fil du test : lors du test de Nymelya, certains ont notamment créé leurs propres histoires, ce qui a permis d'observer un usage concret de cette fonctionnalité.</p>

<h2>9. Demander l'accès et publier</h2>
<p>Pour les comptes concernés, la fin du test fermé permet de demander l'accès à la production, mais ne garantit pas son obtention. Google demande notamment comment les testeurs ont été recrutés, quels retours ont été recueillis et pourquoi le produit est prêt.</p>
<p>Une fois l'accès accordé, créez une version de production, sélectionnez un bundle approprié, renseignez les notes de version et vérifiez les pays de distribution. Soumettez les modifications pour examen, puis publiez selon les paramètres choisis dans la console.</p>
<p>Anticipez les délais : compilation, accès à la production et examen de la version sont des opérations distinctes. Évitez de promettre une date de lancement précise avant d'avoir obtenu les validations nécessaires.</p>

<h2>10. Maintenir l'application</h2>
<p>Chaque nouveau bundle destiné à remplacer une version publiée doit avoir un <code>versionCode</code> supérieur. Avec EAS <code>autoIncrement</code>, cette contrainte peut être automatisée, indépendamment de la version publique.</p>
<p>EAS Update permet aussi de distribuer certaines modifications JavaScript et ressources compatibles avec le runtime natif installé. Il nécessite une configuration dédiée et ne doit pas servir à contourner les règles de Google Play. Une modification native nécessite généralement un nouveau build.</p>
<p>Après publication, surveillez les rapports de stabilité, les retours des utilisateurs et l'évolution des exigences Android. Une application distribuée est un produit à maintenir, pas seulement un projet à compiler.</p>

<h2>Checklist avant publication</h2>
<ul>
  <li>Identifiant Android définitif, API cible et versionnement vérifiés ;</li>
  <li>environnement de production, permissions et signature contrôlés ;</li>
  <li>AAB généré et parcours essentiels testés sur un appareil physique ;</li>
  <li>fiche, visuels, pays et langues configurés ;</li>
  <li>confidentialité, sécurité des données et classification renseignées ;</li>
  <li>suppression de compte et accès de validation disponibles si nécessaires ;</li>
  <li>test interne effectué et test fermé terminé si obligatoire ;</li>
  <li>accès à la production obtenu si nécessaire ;</li>
  <li>notes de version préparées et version soumise.</li>
</ul>

<h2>Conclusion</h2>
<p>Expo simplifie considérablement la compilation et la distribution des applications React Native. Les exigences de Google Play rappellent toutefois que la publication dépasse la seule technique.</p>
<p>Qu'il s'agisse d'une application familiale, d'un outil sportif ou d'un jeu, les grandes étapes restent similaires. Ce sont les données, le public et les usages qui déterminent les précautions propres à chaque produit.</p>
<p>Intégrer la publication dès le développement permet de limiter les surprises et de consacrer davantage de temps à ce qui compte : construire une application réellement utilisable et maintenable. Si votre application est un jeu, vous pouvez aussi lire <a href="/articles/separer-moteur-jeu-interface">pourquoi j'ai séparé le moteur de mes jeux de leur interface</a>.</p>

<h2>Ressources officielles</h2>
<ul>
  <li><a href="https://docs.expo.dev/build/setup/">Expo : EAS Build</a> ;</li>
  <li><a href="https://docs.expo.dev/build/eas-json/">Expo : configuration eas.json</a> ;</li>
  <li><a href="https://docs.expo.dev/eas/environment-variables/">Expo : variables d'environnement</a> ;</li>
  <li><a href="https://docs.expo.dev/submit/android/">Expo : soumission Android</a> ;</li>
  <li><a href="https://docs.expo.dev/eas-update/introduction/">Expo : EAS Update</a> ;</li>
  <li><a href="https://developer.android.com/studio/publish/app-signing">Android : signature</a> ;</li>
  <li><a href="https://support.google.com/googleplay/android-developer/answer/14151465">Google Play : exigences de test</a> ;</li>
  <li><a href="https://support.google.com/googleplay/android-developer/answer/9845334">Google Play : pistes de test</a> ;</li>
  <li><a href="https://support.google.com/googleplay/android-developer/answer/11926878">Google Play : niveau d'API cible</a> ;</li>
  <li><a href="https://support.google.com/googleplay/android-developer/answer/9859348">Google Play : préparer une version</a>.</li>
</ul>
  `.trim(),
};

export default post;
