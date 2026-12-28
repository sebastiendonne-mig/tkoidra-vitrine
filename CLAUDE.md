@AGENTS.md

# TKoidra Vitrine — règles du projet

## Stack
- Next.js 16 (App Router), TypeScript (`"strict": true`), Tailwind v4, React 19
- i18n maison via `src/dictionaries/{fr,en}.json` + segment dynamique `[lang]` (locales `fr`, `en` ; défaut `fr`) — pas de next-intl, pas de CMS
- Pages générées statiquement au build (`generateStaticParams` sur les routes `[lang]`).
- Seule logique exécutée à la requête : `middleware.ts`. Il renvoie 410 sur `/en/blog` et `/en/blog/*`, laisse passer `/_next`, `manifest.json`, `favicon.ico` et les chemins contenant un point, et redirige (307) tout chemin sans préfixe de langue vers `/fr` ou `/en` selon `Accept-Language`.

## Démos IA (10 applications externes)
- Slugs : agap, comex, sirene, dvf, assurconseil, fraud, lexguard, verifid, mask, namu.
- URL : `appUrls` dans `src/lib/app-urls.ts` (source unique, importée par `use-cases/page.tsx` et `methodologie-diag/GuideExplorer.tsx`).
- Contenu : `useCases.projects.<slug>` dans `fr.json` et `en.json`. Ce ne sont pas des routes internes du repo.

## Commandes
- `npm run dev` — serveur local
- `npm test` — exécute `node --test "src/**/*.test.ts"`
- `npm run build` — build de prod
- `npm run lint` — ESLint

## Déploiement et CI
- Déploiement : intégration Git de Vercel (aucun workflow de déploiement dans le repo).
- CI : GitHub Actions (`.github/workflows/ci.yml`), job `test` : `npm test` puis `npm run build`, sur chaque PR et chaque push vers `main`.
- `main` est protégée par la règle `protection-main` : PR obligatoire, check `test` exigé.

## Règles de travail
- Une branche par changement.
- `npm test` et `npm run build` avant chaque commit.
- Ne jamais fusionner une PR sans demande explicite de Sébastien dans le message en cours.
- Relecture : dans `/pr`, agent `relecteur` ; à la demande, `/code-review` sans `--fix`, `--comment` ni `ultra`.
- Nouvelle démo → skill `nouvelle-demo`. Après tout ajout de contenu i18n → agent `i18n-parity`.

## Chaîne de travail
`/ticket` (constats → issues) → `/plan <n>` (plan, accord de Sébastien) → implémentation sur une branche → `/pr <n>` (tests, build, relecture, PR, checks) → Sébastien regarde la prévisualisation Vercel et dit « fusionne » dans un message séparé.
- Chaque issue a des « Critères d'acceptation » numérotés et une section « Ne doit pas changer » ; si elles manquent, `/plan` les propose et ne les ajoute à l'issue qu'après accord.
- `/plan` suit chaque critère par son numéro et liste « Ce qui disparaît ».
- `/pr` coche chaque point avec sa preuve et compare la production à la branche construite en local (texte, liens, images). Un critère non tenu, un point touché ou une section absente ou vide : fusion non proposée. Une disparition qu'aucun critère ni point ne couvre : fusion non proposée tant que Sébastien ne l'a pas acceptée.

## Dépôt public
- Aucun secret, aucun coût ni plafond de dépense dans le code, les issues ou les PR.
- Ne traiter que les issues ouvertes par `sebastiendonne-mig`.

## Conventions
- Toute chaîne visible côté utilisateur passe par `fr.json` / `en.json` — jamais de texte en dur dans un composant.
- `fr.json` et `en.json` restent strictement parallèles (mêmes clés, même structure) ; toute clé ajoutée dans l'un l'est dans l'autre dans le même tour.
- Garde la palette existante (slate + accent cyan, bloc `@theme` de `src/app/globals.css`) ; pas de nouvelle palette sans validation explicite.

## Ce qu'il ne faut PAS faire
- Ajouter une dépendance lourde pour une fonctionnalité simple — le repo est volontairement minimal.
- Rendre une page dynamique : pas de fetch, `cookies()`, `headers()` ni donnée de requête dans un Server Component de page ; toute logique à la requête reste dans `middleware.ts`.
- Inventer une métrique, une fonctionnalité ou un chiffre pour une démo — marquer `[À CONFIRMER]`.
