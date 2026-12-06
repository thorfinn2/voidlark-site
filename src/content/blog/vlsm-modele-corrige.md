---
title: "VLSM : modèle de corrigé CCNA"
description: "Découper 192.168.10.0/24 selon cinq besoins en hôtes, du plus gros bloc au plus petit, avec les contrôles à refaire sur un autre énoncé."
pubDate: 2026-11-12
tags:
  - CCNA
  - VLSM
  - IPv4
template: true
lang: fr
draft: false
---

## Objectif

Poser une méthode de VLSM (Variable Length Subnet Mask) que je peux refaire sans hésiter le jour d’un TP ou d’un entraînement CCNA. L’exemple est inventé pour la note. Les adresses sont privées, au sens de la [RFC 1918](https://datatracker.ietf.org/doc/html/rfc1918).

## Énoncé

On dispose de `192.168.10.0/24`. Il faut loger, sans recouvrement&nbsp;:

| Nom | Hôtes demandés |
| --- | --- |
| LAN direction | 60 |
| LAN atelier | 28 |
| LAN invités | 12 |
| Liaison R1–R2 | 2 |
| Liaison R2–R3 | 2 |

La passerelle n’est pas imposée. Je la noterai à part, au premier ou au dernier hôte utilisable, selon la consigne du sujet. Ici je ne la fixe pas.

## Rappel utile

Un préfixe `/n` laisse `32 − n` bits pour le bloc. La taille du bloc est `2^(32 − n)`. Dans un réseau classique, deux adresses ne sont pas des hôtes&nbsp;: l’adresse réseau et la diffusion. Le nombre d’hôtes utilisables est donc `2^(32 − n) − 2`.

Pour un besoin de `N` hôtes, je cherche la plus petite puissance de deux telle que `2^k − 2 ≥ N`. Le préfixe vaut `32 − k`.

| Besoin | k | Bloc `2^k` | Hôtes utilisables | Préfixe | Masque |
| --- | --- | --- | --- | --- | --- |
| 60 | 6 | 64 | 62 | /26 | 255.255.255.192 |
| 28 | 5 | 32 | 30 | /27 | 255.255.255.224 |
| 12 | 4 | 16 | 14 | /28 | 255.255.255.240 |
| 2 | 2 | 4 | 2 | /30 | 255.255.255.252 |

Le `/26` se lit vite en binaire sur le dernier octet&nbsp;: `11000000`, soit 192. Le pas entre deux réseaux de cette taille est 64.

Pour une liaison point à point, le réflexe CCNA reste le `/30` (deux hôtes). Le `/31` existe ([RFC 3021](https://datatracker.ietf.org/doc/html/rfc3021)) sur des équipements récents. Je ne l’utilise que si le sujet le demande.

## Ordre

Je trie les blocs du plus grand au plus petit. Si je place d’abord les `/30`, le gros LAN de 60 hôtes peut se retrouver à cheval sur une frontière et ne plus tenir dans ce qui reste.

1. LAN direction, bloc 64, `/26`
2. LAN atelier, bloc 32, `/27`
3. LAN invités, bloc 16, `/28`
4. Liaison R1–R2, bloc 4, `/30`
5. Liaison R2–R3, bloc 4, `/30`

L’adresse réseau de chaque bloc doit être alignée&nbsp;: dans ce `/24`, le dernier octet est un multiple de la taille du bloc.

## Corrigé

Réseau parent&nbsp;: `192.168.10.0/24`, de `.0` à `.255`, masque `255.255.255.0`.

| Nom | Préfixe | Masque | Réseau | Première | Dernière | Diffusion |
| --- | --- | --- | --- | --- | --- | --- |
| LAN direction | /26 | 255.255.255.192 | 192.168.10.0 | 192.168.10.1 | 192.168.10.62 | 192.168.10.63 |
| LAN atelier | /27 | 255.255.255.224 | 192.168.10.64 | 192.168.10.65 | 192.168.10.94 | 192.168.10.95 |
| LAN invités | /28 | 255.255.255.240 | 192.168.10.96 | 192.168.10.97 | 192.168.10.110 | 192.168.10.111 |
| Liaison R1–R2 | /30 | 255.255.255.252 | 192.168.10.112 | 192.168.10.113 | 192.168.10.114 | 192.168.10.115 |
| Liaison R2–R3 | /30 | 255.255.255.252 | 192.168.10.116 | 192.168.10.117 | 192.168.10.118 | 192.168.10.119 |

Il reste `192.168.10.120` à `192.168.10.255` (136 adresses). Je ne les résume pas en un seul préfixe&nbsp;: la prochaine demande repart de `.120`, sur un bloc aligné.

Vérification rapide des tailles&nbsp;: 62 ≥ 60, 30 ≥ 28, 14 ≥ 12, 2 ≥ 2, 2 ≥ 2. Les plages `0–63`, `64–95`, `96–111`, `112–115` et `116–119` se suivent sans trou ni recouvrement, et restent dans le `/24`.

## Contrôles à recopier

Pour chaque ligne du tableau&nbsp;:

1. Hôtes utilisables ≥ besoin.
2. Diffusion = réseau + taille du bloc − 1.
3. Première = réseau + 1, dernière = diffusion − 1 (modèle classique, pas un `/31`).
4. Le dernier octet du réseau est un multiple de la taille du bloc.
5. La ligne suivante commence juste après la diffusion précédente.
6. Tout tient dans le réseau parent.

## Erreurs que je surveille

- Trier par taille croissante, puis ne plus pouvoir caser le plus gros LAN.
- Oublier réseau et diffusion&nbsp;: un besoin de 32 hôtes ne tient pas dans un `/27` (30 hôtes).
- Poser un `/28` sur une adresse non multiple de 16, par exemple `.100`.
- Recopier le masque `/24` du parent sur tous les LAN.
- Choisir un `/31` alors que la consigne demande le modèle `/30`.

## Grille vierge

Même parent, autres besoins. Je duplique le fichier de cette note et je ne garde que la grille.

| Nom | Besoin | Bloc | Préfixe | Réseau | Première | Dernière | Diffusion |
| --- | --- | --- | --- | --- | --- | --- | --- |
| … | … | … | /… | 192.168.10.___ | … | … | … |

À la fin, une phrase suffit pour la place restante&nbsp;: de quelle adresse à quelle adresse, et pourquoi ce n’est pas forcément un seul préfixe.

## Reprendre ce modèle

1. Copier `src/content/blog/vlsm-modele-corrige.md`.
2. Changer le titre, la date et l’énoncé.
3. Refaire le tri, le tableau et les six contrôles.
4. Laisser `draft: true` tant que les plages ne sont pas revérifiées à la main.
