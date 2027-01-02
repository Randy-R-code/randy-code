export interface OpenSourceProject {
  name: string;
  description: string;
  tags: string[];
  href?: string;
  githubUrl: string;
  npmUrl?: string;
  playStoreUrl?: string;
  projectSlug?: string;
  articleSlug?: string;
}

export const openSourceProjects: OpenSourceProject[] = [
  {
    name: "InfraLens",
    description:
      "Un outil open source qui rassemble les principaux signaux techniques d'un site dans un rapport lisible.",
    tags: ["Next.js", "TypeScript", "Node.js"],
    githubUrl: "https://github.com/Randy-R-code/randy-code",
    projectSlug: "infralens",
    articleSlug: "securiser-analyseur-url-contre-ssrf",
  },
  {
    name: "RepoCheckup",
    description:
      "CLI zero-config qui inspecte un repository JavaScript/TypeScript — configuration, outillage, tests et CI — et signale les incohérences qu'un reviewer expérimenté relèverait.",
    tags: ["CLI", "TypeScript", "npm"],
    githubUrl: "https://github.com/Randy-R-code/repo-checkup",
    npmUrl: "https://www.npmjs.com/package/repo-checkup",
    articleSlug: "construire-moins-de-projets-vraiment-utiles",
  },
  {
    name: "CookieCheckup",
    description:
      "Un outil open source qui simule le cycle de vie d'un cookie HTTP : acceptation, stockage, matching des requêtes et accès JavaScript.",
    tags: ["Next.js", "React", "TypeScript"],
    href: "https://cookie-checkup.vercel.app",
    githubUrl: "https://github.com/Randy-R-code/cookie-checkup",
    articleSlug: "construire-moins-de-projets-vraiment-utiles",
  },
  {
    name: "NativeProbe",
    description:
      "Un playground mobile pour explorer et tester les capacités réelles d'un appareil : 13 sondes interactives (capteurs, réseau, biométrie, permissions...), sans compte, sans backend ni télémétrie.",
    tags: ["React Native", "Expo", "Android"],
    githubUrl: "https://github.com/Randy-R-code/nativeprobe",
    playStoreUrl:
      "https://play.google.com/store/apps/details?id=com.randycode.nativeprobe",
    projectSlug: "nativeprobe",
    articleSlug: "publier-application-android-expo-google-play",
  },
];
