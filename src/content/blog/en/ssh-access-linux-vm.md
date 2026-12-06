---
title: "Lab note: SSH access to a Linux VM"
description: "A template for documenting SSH access to a practice-lab VM: dedicated account, key, and a check before reloading the service."
pubDate: 2026-11-26
tags:
  - Linux
  - SSH
  - lab
template: true
lang: en
key: ssh-vm-labo
draft: false
---

## Goal

Keep a short sheet for the admin access of a lab VM: who connects, with which key, and how I test without locking myself out. The VM stays on the lab network (the hypervisor's private network). This note does not describe a machine exposed to the Internet.

## What the sheet must contain

- The operating system and the OpenSSH version (`ssh -V`), because directive names change.
- The name of the lab user, which is not `root`.
- The fact that a key is in place, without pasting the private key.
- The diff or the relevant excerpt of `sshd_config`.
- The command that tests the configuration, then the one that reloads it.
- The result of a trial from a second session, with the old one left open.

## Account and key

I create a dedicated user, for example `labo`, with key-based login. The key is generated on the machine that connects, not in a repository:

```
ssh-keygen -t ed25519 -a 100 -C "labo-vm"
```

The private key stays in the user's directory on that machine. I copy it neither into the blog nor into Git. The sheet can say "Ed25519 key, comment labo-vm" and stop there.

The test, to a documentation address, looks like this:

```
ssh -i ~/.ssh/id_ed25519 labo@192.0.2.10
```

`192.0.2.10` belongs to the RFC 5737 test network. In the lab I replace it with the VM's real address, and I do not publish a home address.

## Target settings

I only copy a block if it matches the installed version. On a recent OpenSSH, the baseline I look for is:

```
PermitRootLogin no
PasswordAuthentication no
KbdInteractiveAuthentication no
PubkeyAuthentication yes
AllowUsers labo
```

On an old VM, the equivalent of `KbdInteractiveAuthentication` may still be called `ChallengeResponseAuthentication`. I check it against that version's manual (`man sshd_config`) and write down the name actually accepted. `sshd -t` will reject an unknown directive: that is the useful signal, not a reason to force the reload.

`AllowUsers` limits the permitted accounts. If the lab assignment requires another name, that name goes in the sheet, not `labo`.

## Testing without locking yourself out

1. Open an SSH session and keep it open.
2. In another window, run `sudo sshd -t`. As long as this command reports an error, I do not reload.
3. Reload the unit, whose name depends on the distribution: often `ssh`, sometimes `sshd`. I note it beforehand.
4. From a third attempt, check that `labo` gets in with the key, that the password is refused, and that `root` cannot log in over SSH.
5. Only then close the old session.

If step 4 fails, the old session is used to put the previous file back. It is the only safety net of this sheet.

## What does not belong in the published note

- Private key, passphrase, account password.
- The home IP address or a hostname that points to it.
- A full copy of a distribution's `sshd_config`, with all its original comments. The modified excerpt is enough.

Blocking repeated attempts, for example with a tool such as fail2ban, comes after this baseline, and only if the VM leaves the lab network. It does not replace key-based authentication.

## Reusing this template

1. Copy `src/content/blog/en/ssh-access-linux-vm.md`.
2. Replace the versions, the user name and the systemd unit name with those of the VM.
3. Paste the real excerpt, not a stricter one than what was tested.
4. Keep `draft: true` until the "old session still open" test has been done.
