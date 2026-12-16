# Cédric Ngouné — portfolio

Site personnel : projets, parcours, services et contact. Next.js 16 + Tailwind 4,
en français (`/`) et en anglais (`/en`).

```
src/
  app/          Pages (/, /en) et route /api/visit (alerte email)
  components/   Composants du site
  content/      Textes et données : site.ts (FR), site-en.ts (EN), labels.ts
public/         Images, CV, visuels des projets
```

Le contenu (missions, coordonnées, stacks…) se modifie dans `src/content/site.ts`
(et `site-en.ts` pour l'anglais).

## Développement

```bash
yarn install
yarn dev          # http://localhost:3000
yarn typecheck
yarn build
```

Copier `.env.example` en `.env.local` pour le développement local.

## Variables d'environnement

| Variable               | Rôle                                                         |
| ---------------------- | ------------------------------------------------------------ |
| `NEXT_PUBLIC_SITE_URL` | Adresse publique (défaut `https://www.cedricngoune.com`)     |
| `RESEND_API_KEY`       | Alerte email à chaque visite (sans elle, rien n'est envoyé)  |
| `VISIT_ALERT_TO`       | Destinataire de l'alerte (facultatif, défaut : email du site) |

## Déploiement

Un seul projet Vercel, **Root Directory vide** (racine du dépôt), framework Next.js.
Chaque push sur `master` déploie le site.
