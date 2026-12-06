# DNS Namecheap pour voidlark.me

Ces enregistrements sont **à appliquer à la main** dans Namecheap. Ce dépôt ne se connecte pas au compte du registrar et ne modifie pas la zone. Tant que ce n’est pas fait dans l’interface Namecheap, `voidlark.me` ne pointe pas vers GitHub Pages.

Hypothèse : le domaine est enregistré chez Namecheap et **son DNS y est géré** (BasicDNS, PremiumDNS ou FreeDNS). Chemin : Domain List → Manage → onglet **Advanced DNS** → Host Records.

Si les nameservers du domaine pointent ailleurs, il faut créer les mêmes enregistrements chez cet autre hébergeur DNS. Les valeurs ci-dessous ne changent pas ; seul l’écran change.

Dans le champ Host de Namecheap, on saisit le préfixe, pas le nom complet. `@` désigne l’apex `voidlark.me`. Écrire `www.voidlark.me` dans Host produirait `www.voidlark.me.voidlark.me`.

## Nettoyer avant d’ajouter

Retirer ce qui empêche GitHub d’émettre le certificat ou ce qui contredit « ce domaine n’envoie pas de courrier » :

- enregistrement **URL Redirect** (redirection Namecheap) sur `@` ou `www` ;
- page de parking, et tout **A** ou **AAAA** sur `@` qui n’est pas dans la liste GitHub ci-dessous ;
- un **CNAME** sur `@` (il ne peut pas coexister avec les A de l’apex) ;
- un **CNAME** `www` qui pointe ailleurs que `thorfinn2.github.io` ;
- un joker `*` (risque de prise de contrôle d’un sous-domaine) ;
- un second enregistrement SPF (un seul TXT SPF est valide) ;
- les MX d’une redirection e-mail ou d’un hébergement, si le domaine ne doit ni envoyer ni recevoir de courrier.

Ne pas créer d’enregistrement ALIAS ou ANAME en plus des A / AAAA.

## Apex : GitHub Pages

Quatre **A** et quatre **AAAA**, tous sur l’hôte `@`. TTL : Automatic (ou la plus basse valeur proposée le temps de la mise au point).

| Type | Host | Value |
| --- | --- | --- |
| A | `@` | `185.199.108.153` |
| A | `@` | `185.199.109.153` |
| A | `@` | `185.199.110.153` |
| A | `@` | `185.199.111.153` |
| AAAA | `@` | `2606:50c0:8000::153` |
| AAAA | `@` | `2606:50c0:8001::153` |
| AAAA | `@` | `2606:50c0:8002::153` |
| AAAA | `@` | `2606:50c0:8003::153` |

Ce sont les adresses publiées par GitHub pour un domaine apex. Il les faut toutes. L’apex ne se fait pas en CNAME chez Namecheap.

Équivalent zone :

```text
voidlark.me.  A     185.199.108.153
voidlark.me.  A     185.199.109.153
voidlark.me.  A     185.199.110.153
voidlark.me.  A     185.199.111.153
voidlark.me.  AAAA  2606:50c0:8000::153
voidlark.me.  AAAA  2606:50c0:8001::153
voidlark.me.  AAAA  2606:50c0:8002::153
voidlark.me.  AAAA  2606:50c0:8003::153
```

## www

Un seul CNAME. La cible est le site utilisateur GitHub, **sans** le nom du dépôt, **sans** `https://`, **sans** chemin.

| Type | Host | Value |
| --- | --- | --- |
| CNAME | `www` | `thorfinn2.github.io` |

```text
www.voidlark.me.  CNAME  thorfinn2.github.io.
```

Dans le formulaire, la valeur est `thorfinn2.github.io`. Si Namecheap ajoute lui-même le point final dans la zone, le laisser. Ne pas saisir `thorfinn2.github.io/voidlark-site`.

Quand le domaine personnalisé du dépôt est l’apex `voidlark.me`, GitHub redirige `www` vers l’apex. Ne pas ajouter en plus une URL Redirect Namecheap.

## CAA — Let’s Encrypt

GitHub Pages demande le certificat à Let’s Encrypt. Un CAA qui n’autorise pas `letsencrypt.org` bloque l’HTTPS.

| Type | Host | Flag | Tag | Value |
| --- | --- | --- | --- | --- |
| CAA Record | `@` | `0` | `issue` | `letsencrypt.org` |
| CAA Record | `@` | `0` | `issuewild` | `;` |

Dans Advanced DNS : Add New Record → CAA Record. Le tag se choisit dans la liste (`issue` ou `issuewild`). La valeur se saisit **sans guillemets**.

```text
voidlark.me.  CAA  0 issue "letsencrypt.org"
voidlark.me.  CAA  0 issuewild ";"
```

`issue` autorise Let’s Encrypt pour les noms ordinaires (`voidlark.me`, `www.voidlark.me`). `issuewild` avec un point-virgule interdit les certificats joker (`*.voidlark.me`), dont Pages n’a pas besoin. Ne pas mettre d’adresse `iodef` : il n’y a pas de boîte mail.

Si le formulaire rejette `;` pour `issuewild`, garder au minimum l’enregistrement `issue` / `letsencrypt.org`. Sans `issuewild`, Let’s Encrypt peut aussi émettre un joker ; le certificat du site, lui, n’est pas un joker.

## Courrier : le domaine n’envoie rien

Un seul SPF, sur l’apex. Pas de second TXT qui commencerait aussi par `v=spf1`.

| Type | Host | Value |
| --- | --- | --- |
| TXT | `@` | `v=spf1 -all` |

DMARC, politique `p=reject`. Pas de `rua` : il n’y a pas d’adresse où recevoir les rapports.

| Type | Host | Value |
| --- | --- | --- |
| TXT | `_dmarc` | `v=DMARC1; p=reject; sp=reject; adkim=s; aspf=s; pct=100` |

`p=reject` refuse le courrier qui prétend venir du domaine. `sp=reject` fait de même pour les sous-domaines. `adkim=s` et `aspf=s` exigent un alignement strict. `pct=100` applique la politique à tout le flux. Le host est `_dmarc`, pas `_dmarc.voidlark.me`.

MX nul (RFC 7505), pour annoncer qu’aucun courrier n’est accepté :

| Type | Host | Value (mail server) | Priority |
| --- | --- | --- | --- |
| MX | `@` | `.` | `0` |

```text
voidlark.me.  TXT  "v=spf1 -all"
_dmarc.voidlark.me.  TXT  "v=DMARC1; p=reject; sp=reject; adkim=s; aspf=s; pct=100"
voidlark.me.  MX  0 .
```

Si le formulaire MX refuse un point seul, ne pas le remplacer par un serveur Namecheap. SPF et DMARC restent les annonces d’envoi. Le MX nul ne concerne que la réception.

## Vérifier le domaine dans GitHub

À faire par le propriétaire du compte. Ce dépôt ne connaît pas le jeton, et il ne faut pas en inventer un.

Le contrôle se fait dans les **réglages du profil**, pas seulement dans ceux du dépôt : photo de profil → Settings → Pages (section Code, planning, and automation) → Add a domain → saisir `voidlark.me`.

GitHub affiche alors un TXT à créer :

| Type | Host | Value |
| --- | --- | --- |
| TXT | `_github-pages-challenge-thorfinn2` | la chaîne indiquée par GitHub, copiée telle quelle |

```text
dig _github-pages-challenge-thorfinn2.voidlark.me TXT +short
```

Quand la réponse contient cette chaîne, revenir sur la page GitHub et cliquer **Verify**. Laisser le TXT en place : il empêche un autre compte GitHub de publier Pages sur ce domaine.

Réglages du dépôt `thorfinn2/voidlark-site`, eux aussi manuels :

1. Settings → Pages → Build and deployment → Source : **GitHub Actions**.
2. Custom domain : `voidlark.me` (identique à `public/CNAME`, sans schéma, sans `www`).
3. Attendre que le contrôle DNS passe et que le certificat soit émis. Cela peut prendre du temps après la propagation.
4. Cocher alors **Enforce HTTPS**. GitHub redirige le HTTP vers le HTTPS. La case reste indisponible tant que le certificat n’existe pas ; la cocher trop tôt ne le crée pas plus vite.

Le fichier `public/CNAME` est recopié à la racine du site déployé. S’il ne contient pas exactement `voidlark.me`, le réglage de domaine personnalisé peut être écrasé au déploiement suivant.

## Contrôles

Après propagation (souvent quelques minutes, parfois plus) :

```bash
dig +short voidlark.me A
dig +short voidlark.me AAAA
dig +short www.voidlark.me CNAME
dig +short voidlark.me CAA
dig +short voidlark.me TXT
dig +short _dmarc.voidlark.me TXT
dig +short voidlark.me MX
```

Attendu : les quatre adresses A, les quatre AAAA, un CNAME `www` vers `thorfinn2.github.io`, un CAA `issue` pour `letsencrypt.org`, un TXT `v=spf1 -all`, un TXT DMARC avec `p=reject`, et un MX de priorité 0 vers `.` si le formulaire l’a accepté. Aucune autre adresse A ou AAAA sur l’apex.
