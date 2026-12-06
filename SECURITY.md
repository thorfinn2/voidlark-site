# Politique de sécurité

Projet : site statique voidlark.me (pseudonyme Void Lark). Aucun formulaire, aucun cookie, aucun script tiers, aucune adresse électronique publiée.

## Signaler une vulnérabilité

- Fichier public du site : <https://voidlark.me/.well-known/security.txt> (contact par le profil GitHub, sans donnée sensible).
- Avis de sécurité privé GitHub sur ce dépôt : onglet « Security » → « Report a vulnerability ».

N'envoyez pas de donnée personnelle et ne publiez pas de preuve de concept fonctionnelle dans une issue publique. Les réponses se font au mieux, sans délai garanti.

## Périmètre

- Dans le périmètre : le contenu publié, les en-têtes et la politique CSP définis dans `src/layouts/Base.astro`, le script `scripts/verify-build.mjs`, le workflow `.github/workflows/deploy.yml`.
- Hors périmètre : GitHub Pages et le DNS (signaler aux éditeurs), les tests intrusifs, l'ingénierie sociale, le déni de service.

## Ce que le site n'affirme pas

Les trois projets (homelab, secapi, cloudlab) sont des labos en cours. Aucun service public n'est ouvert pour l'instant.

## Versions prises en charge

La branche `main`.

---
English summary: report through GitHub private advisories or the profile listed in security.txt. No email is published.
