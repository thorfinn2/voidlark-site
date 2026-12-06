# Void Lark

Portfolio et notes de labo (réseaux, Linux, cloud, sécurité), publiés sous le nom **Void Lark**. Le site est statique, en trois langues (français par défaut, anglais, chinois simplifié), et n’embarque qu’un seul petit script local pour mémoriser la langue. La cible est [https://voidlark.me](https://voidlark.me), servie par GitHub Pages.

[![Build](https://github.com/thorfinn2/voidlark-site/actions/workflows/deploy.yml/badge.svg)](https://github.com/thorfinn2/voidlark-site/actions/workflows/deploy.yml)
[![Licence MIT](https://img.shields.io/badge/licence-MIT-blue.svg)](LICENSE)

*A static Astro portfolio for network and security labs, served at voidlark.me, in French (default), English and Simplified Chinese, with a strict CSP and a single tiny local script for language choice.* · *一个静态的 Astro 作品集,展示网络与安全实验项目，提供法语（默认）、英语和简体中文三种语言。*

Le compte GitHub lié aux dépôts est `thorfinn2`.

## Stack

- [Astro](https://astro.build/) 7, génération statique, routage i18n intégré (`fr` par défaut, `en`, `zh`), sans bibliothèque d’i18n.
- Un seul script, `public/lang.js` (environ 2 Ko, local, sans réseau) : il mémorise le choix de langue et choisit la langue à la première visite de la racine.
- Une feuille de style locale et les polices du système, pour limiter les requêtes.
- Notes en Markdown (collections de contenu).
- GitHub Actions construit le site. GitHub Pages le publie.
- `public/CNAME` contient `voidlark.me`.

Astro convient ici parce que les pages sont pré-rendues, le blog reste des fichiers, et le résultat se déploie comme un dossier `dist/` sans serveur.

## Développement

Node.js **22.23.4** ou plus récent (fichier `.node-version`).

```bash
npm ci
npm run dev
```

Le serveur local écoute sur [http://127.0.0.1:4321](http://127.0.0.1:4321).

```bash
npm run build
npm run preview
```

`npm run build` enchaîne le contrôle de types (`astro check`), la génération, puis `scripts/verify-build.mjs`. Le script vérifie le CNAME, `security.txt`, la présence des trois projets (et l’absence de lien vers les dépôts tant qu’ils sont privés, voir `reposPublic` dans `src/data/site.ts`), les trois langues (`/`, `/en/`, `/zh/` : `lang`, `hreflang`, sélecteur, canonical, plan du site, 404), l’absence de tout script autre que `lang.js` et de pisteur, et les enregistrements décrits dans `docs/DNS.md`.

## Déploiement

Workflow : [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml).

- Une pull request lance le build et les vérifications. Elle ne publie pas.
- Un push sur `main` publie `dist/` avec `actions/deploy-pages`.
- L’artefact inclut les fichiers cachés (`include-hidden-files`). Sans cela, Pages omet `.well-known/security.txt`.

Réglages du dépôt, à faire une fois à la main. Rien ici ne les a activés :

1. Settings → Pages → Build and deployment → Source : **GitHub Actions**.
2. Custom domain : `voidlark.me`, identique à `public/CNAME`.
3. DNS Namecheap : suivre [docs/DNS.md](docs/DNS.md). **À appliquer à la main.** Ce dépôt ne parle pas à Namecheap.
4. Quand le certificat Let’s Encrypt est émis, cocher **Enforce HTTPS**. La case ne sert à rien tant que le certificat n’existe pas. Le workflow ne peut pas poser cette option, ni les en-têtes HTTP que Pages n’expose pas (HSTS, `X-Frame-Options`, `X-Content-Type-Options`).

Le site est construit pour `https://voidlark.me/` (liens à la racine). L’adresse `https://thorfinn2.github.io/voidlark-site/` n’est pas une cible de prévisualisation : les ressources y seraient demandées à la racine du domaine `github.io`.

## DNS

Le détail des enregistrements A, AAAA, CNAME, CAA, SPF, DMARC et MX nul est dans [docs/DNS.md](docs/DNS.md), avec le TXT de vérification du domaine (`_github-pages-challenge-thorfinn2`). La valeur de ce TXT est affichée par GitHub au moment de la vérification. Elle n’est pas dans le dépôt.

## Sécurité du site

Chaque page envoie, en balises meta, ce que le navigateur accepte sans en-tête HTTP :

- `Content-Security-Policy` : un seul script, celui du site (`script-src 'self'`, aucun script inline ni tiers), feuilles de style du site seulement, pas de formulaire, pas de police distante, `upgrade-insecure-requests`. Les directives `frame-ancestors`, `report-uri` et `sandbox` sont omises : une meta les ignore, et certains navigateurs écartent alors toute la politique.
- `Referrer-Policy` via `<meta name="referrer" content="no-referrer">`.

`public/.well-known/security.txt` suit la RFC 9116. Le champ `Expires` doit être mis à jour avant échéance, avec au plus un an d’avance. Le canal de signalement indiqué dans `security.txt` reste le profil GitHub. Voir aussi [SECURITY.md](SECURITY.md).

Pas de mesure d’audience, pas de cookie ajouté par le site, pas de secret dans le workflow.

## Plan du dépôt

| Chemin | Rôle |
| --- | --- |
| `src/i18n/` | Tous les textes : `fr.ts` (référence), `en.ts`, `zh.ts`, et les routes par langue (`index.ts`) |
| `src/views/` | Pages communes aux trois langues (accueil, projets, contact, mentions, blog) |
| `src/pages/` | Français à la racine (`index`, `projets`, `contact`, `mentions`, `blog/`, `404`) |
| `src/pages/[locale]/` | `/en/…` et `/zh/…` (`projects`, `contact`, `legal`, `blog/`) |
| `public/lang.js` | Choix de la langue (seul script du site) |
| `src/content/blog/` | Sources Markdown |
| `public/CNAME` | Domaine Pages |
| `public/.well-known/security.txt` | Divulgation |
| `docs/DNS.md` | Zone Namecheap |

Les labos liés, tous en cours : `voidlark-cloudlab`, `voidlark-secapi`, `voidlark-homelab`. Tant que `reposPublic` est faux dans `src/data/site.ts`, le site les décrit sans lien GitHub (un lien vers un dépôt privé répondrait 404). Passer le drapeau à `true` seulement quand les dépôts sont publics.

## Ajouter une note

Créer `src/content/blog/mon-sujet.md` (version française) puis ses traductions `src/content/blog/en/mon-sujet-en.md` et `src/content/blog/zh/mon-sujet-zh.md`. Les trois fichiers sont reliés par la clé `key` (celle du nom du fichier français) :

```yaml
---
title: "Titre"
description: "Une phrase."
pubDate: 2026-12-01
tags:
  - CCNA
draft: false
template: false
lang: fr          # en / zh pour les traductions
key: mon-sujet    # à mettre seulement dans les traductions
---
```

`draft: true` exclut la note du site et des flux RSS. Les titres dans le Markdown commencent au niveau 2 : le titre de page est déjà un `h1`. Une note qui existe dans une seule langue fait échouer `verify-build.mjs`. Les notes actuelles portent encore `template: true` (exemple VLSM, accès SSH de labo) : les remplacer plus tard par des retours d'expérience tirés des labos, sans les présenter comme des modèles.

## Langues

Français par défaut (`/`), anglais (`/en/`) et chinois simplifié (`/zh/`), avec le routage i18n d’Astro (`i18n` dans `astro.config.mjs`). Chaque page existe dans les trois langues, avec `html lang`, `hreflang` (dont `x-default`), `og:locale` et un sélecteur **FR / EN / 中文** dans l’en-tête qui garde la page courante. La page 404 est trilingue (GitHub Pages ne sert qu’un fichier `404.html`).

Choix automatique, uniquement à la première visite de la racine `/` : s’il n’y a pas de choix mémorisé, `lang.js` lit `navigator.languages` (`zh*` → `/zh/`, `en*` ou autre langue non française → `/en/`, `fr` → reste). Le choix du sélecteur est gardé dans `localStorage` et l’emporte toujours. Il n’y a jamais de boucle : redirection depuis `/` seulement, une fois par session. Sans JavaScript, le site reste en français et le sélecteur fonctionne (ce sont de simples liens).

Pour modifier un texte, éditer `src/i18n/fr.ts`, `en.ts` et `zh.ts` ensemble : `en.ts` et `zh.ts` sont typés sur `fr.ts`, le build échoue s’il manque une clé. Les notes de blog sont traduites elles aussi (bandeau « modèle » compris) et chaque langue a son flux RSS : `/rss.xml`, `/en/rss.xml`, `/zh/rss.xml`.

## Licence

MIT. Copyright 2026 Void Lark. Voir [LICENSE](LICENSE).
