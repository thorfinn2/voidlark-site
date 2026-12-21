# Politique de sécurité

Site statique de Natan Viardot, servi sur voidlark.me. Aucun formulaire, aucun cookie, aucun script, aucun pisteur.

## Signaler une vulnérabilité

- Fichier public : <https://voidlark.me/.well-known/security.txt>
- E-mail : natan.viardot@gmail.com
- Avis de sécurité privé GitHub sur ce dépôt : onglet Security, puis Report a vulnerability.

N’envoyez pas de donnée personnelle inutile et ne publiez pas de preuve de concept fonctionnelle dans une issue publique.

## Périmètre

- Dans le périmètre : le contenu publié, la politique CSP dans `src/layouts/Base.astro`, `scripts/verify-build.mjs`, `scripts/test-site.mjs`, le workflow `.github/workflows/deploy.yml`.
- Hors périmètre : GitHub Pages et le DNS, les tests intrusifs, l’ingénierie sociale, le déni de service.

## Versions prises en charge

La branche `main`.
