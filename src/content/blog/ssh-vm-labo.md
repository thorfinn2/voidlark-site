---
title: "Note de labo : accès SSH d’une VM Linux"
description: "Trame pour documenter l’accès SSH d’une VM de travaux pratiques : compte dédié, clé, et vérification avant de recharger le service."
pubDate: 2026-11-26
tags:
  - Linux
  - SSH
  - labo
template: true
lang: fr
draft: false
---

## Objectif

Garder une fiche courte pour l’accès d’administration d’une VM de TP&nbsp;: qui se connecte, avec quelle clé, et comment je teste sans me enfermer dehors. La VM reste sur le réseau du labo (réseau privé de l’hyperviseur). Cette note ne décrit pas une machine exposée sur Internet.

## Ce que la fiche doit contenir

- Le système et la version d’OpenSSH (`ssh -V`), parce que le nom des directives change.
- Le nom de l’utilisateur de TP, qui n’est pas `root`.
- Le fait qu’une clé est en place, sans coller la clé privée.
- Le diff ou l’extrait utile de `sshd_config`.
- La commande de test de la configuration, puis celle de rechargement.
- Le résultat d’un essai depuis une seconde session, l’ancienne restant ouverte.

## Compte et clé

Je crée un utilisateur dédié, par exemple `labo`, avec une connexion par clé. La clé est générée sur le poste qui se connecte, pas sur un dépôt&nbsp;:

```
ssh-keygen -t ed25519 -a 100 -C "labo-vm"
```

La clé privée reste dans le répertoire de l’utilisateur sur ce poste. Je ne la copie ni dans le blog, ni dans Git. La fiche peut dire «&nbsp;clé Ed25519, commentaire labo-vm&nbsp;», et s’arrêter là.

L’essai, vers une adresse de documentation, ressemble à ceci&nbsp;:

```
ssh -i ~/.ssh/id_ed25519 labo@192.0.2.10
```

`192.0.2.10` fait partie du réseau de test de la RFC 5737. Sur le TP, je le remplace par l’adresse réelle de la VM et je ne publie pas une adresse domestique.

## Réglages visés

Je ne copie un bloc que s’il correspond à la version installée. Sur un OpenSSH récent, la base que je cherche est&nbsp;:

```
PermitRootLogin no
PasswordAuthentication no
KbdInteractiveAuthentication no
PubkeyAuthentication yes
AllowUsers labo
```

Sur une vieille VM, l’équivalent de `KbdInteractiveAuthentication` peut encore s’appeler `ChallengeResponseAuthentication`. Je le vérifie avec le manuel de cette version (`man sshd_config`) et je note le nom réellement accepté. `sshd -t` refusera une directive inconnue&nbsp;: c’est le signal utile, pas une raison de forcer le rechargement.

`AllowUsers` limite les comptes autorisés. Si le sujet du TP impose un autre nom, c’est ce nom-là qui figure dans la fiche, pas `labo`.

## Tester sans couper la branche

1. Ouvrir une session SSH qui reste ouverte.
2. Dans une autre fenêtre, lancer `sudo sshd -t`. Tant que cette commande signale une erreur, je ne recharge pas.
3. Recharger l’unité, dont le nom dépend de la distribution&nbsp;: souvent `ssh`, parfois `sshd`. Je le note avant.
4. Depuis une troisième tentative, vérifier que `labo` entre par clé, que le mot de passe est refusé, et que `root` ne se connecte pas en SSH.
5. Seulement ensuite, fermer l’ancienne session.

Si l’étape 4 échoue, l’ancienne session sert à remettre le fichier précédent. C’est le seul filet de cette fiche.

## Ce qui ne va pas dans la note publiée

- Clé privée, phrase de passe, mot de passe de compte.
- Adresse IP de la maison ou nom d’hôte qui la désigne.
- Copie intégrale d’un `sshd_config` de distribution, avec tout le commentaire d’origine. L’extrait modifié suffit.

Un blocage des essais répétés, par exemple avec un outil du type fail2ban, vient après cette base, et seulement si la VM sort du réseau de TP. Il ne remplace pas l’authentification par clé.

## Reprendre ce modèle

1. Copier `src/content/blog/ssh-vm-labo.md`.
2. Remplacer les versions, le nom d’utilisateur et le nom de l’unité systemd par ceux de la VM.
3. Coller l’extrait réel, pas un extrait plus dur que ce qui a été testé.
4. Laisser `draft: true` tant que l’essai «&nbsp;ancienne session encore ouverte&nbsp;» n’est pas fait.
