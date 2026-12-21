# voidlark.me

Site personnel de **Natan Viardot**. Il présente le parcours, les compétences visibles et les quatre projets, pour une recherche d’alternance en cybersécurité, systèmes et réseaux.

Le site est statique, en français par défaut, avec une version anglaise. Il est servi sur [https://voidlark.me](https://voidlark.me) par GitHub Pages.

## Contenu

- Identité : Natan Viardot, Bachelor Cybersécurité & Réseaux, 3e année, Ingetis Paris, RNCP niveau 6, après un BTS CIEL.
- Expérience : IADS Paris, Technology Support Officer, 2024–2026.
- Certification : CCNA 200-301 en préparation.
- Contact public : `natan.viardot@gmail.com`, [LinkedIn](https://www.linkedin.com/in/natan-viardot-742295147), [GitHub](https://github.com/thorfinn2).
- Projets : homelab, cloudlab, secapi, lecteur de badge IoT.

## Stack

- [Astro](https://astro.build/) 7, génération statique.
- Aucun script côté navigateur.
- Notes en Markdown.
- GitHub Actions construit et publie le site.

## Développement

Node.js **22.23.4** ou plus récent.

```bash
npm ci
npx playwright install chrome
npm run dev
```

```bash
npm test
```

`npm test` enchaîne le contrôle de types, le build, `scripts/verify-build.mjs` et `scripts/test-site.mjs`.

## Déploiement

Workflow : [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml).

- Une pull request lance le build et les tests. Elle ne publie pas.
- Un push sur `main` publie `dist/`.

Le DNS est décrit dans [docs/DNS.md](docs/DNS.md).

## Licence

MIT. Voir [LICENSE](LICENSE).
