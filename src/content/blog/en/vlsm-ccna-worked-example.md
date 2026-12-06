---
title: "VLSM: a worked CCNA template"
description: "Splitting 192.168.10.0/24 to fit five host requirements, from the largest block to the smallest, with the checks to redo on another problem."
pubDate: 2026-11-12
tags:
  - CCNA
  - VLSM
  - IPv4
template: true
lang: en
key: vlsm-modele-corrige
draft: false
---

## Goal

Lay down a VLSM (Variable Length Subnet Mask) method that I can redo without hesitation on the day of a lab or a CCNA practice session. The example is invented for this note. The addresses are private, in the sense of [RFC 1918](https://datatracker.ietf.org/doc/html/rfc1918).

## Problem

We have `192.168.10.0/24`. We must fit, without overlap:

| Name | Hosts required |
| --- | --- |
| Management LAN | 60 |
| Workshop LAN | 28 |
| Guest LAN | 12 |
| R1–R2 link | 2 |
| R2–R3 link | 2 |

The gateway is not specified. I note it separately, at the first or last usable host, depending on the instructions of the assignment. Here I do not fix it.

## Useful reminder

A prefix `/n` leaves `32 − n` bits for the block. The block size is `2^(32 − n)`. In a classic network, two addresses are not hosts: the network address and the broadcast address. The number of usable hosts is therefore `2^(32 − n) − 2`.

For a requirement of `N` hosts, I look for the smallest power of two such that `2^k − 2 ≥ N`. The prefix is `32 − k`.

| Requirement | k | Block `2^k` | Usable hosts | Prefix | Mask |
| --- | --- | --- | --- | --- | --- |
| 60 | 6 | 64 | 62 | /26 | 255.255.255.192 |
| 28 | 5 | 32 | 30 | /27 | 255.255.255.224 |
| 12 | 4 | 16 | 14 | /28 | 255.255.255.240 |
| 2 | 2 | 4 | 2 | /30 | 255.255.255.252 |

The `/26` is quickly read in binary on the last octet: `11000000`, which is 192. The step between two networks of this size is 64.

For a point-to-point link, the CCNA reflex remains the `/30` (two hosts). The `/31` exists ([RFC 3021](https://datatracker.ietf.org/doc/html/rfc3021)) on recent equipment. I only use it if the assignment asks for it.

## Order

I sort the blocks from largest to smallest. If I place the `/30`s first, the large 60-host LAN may end up straddling a boundary and no longer fit in what is left.

1. Management LAN, block 64, `/26`
2. Workshop LAN, block 32, `/27`
3. Guest LAN, block 16, `/28`
4. R1–R2 link, block 4, `/30`
5. R2–R3 link, block 4, `/30`

The network address of each block must be aligned: in this `/24`, the last octet is a multiple of the block size.

## Solution

Parent network: `192.168.10.0/24`, from `.0` to `.255`, mask `255.255.255.0`.

| Name | Prefix | Mask | Network | First | Last | Broadcast |
| --- | --- | --- | --- | --- | --- | --- |
| Management LAN | /26 | 255.255.255.192 | 192.168.10.0 | 192.168.10.1 | 192.168.10.62 | 192.168.10.63 |
| Workshop LAN | /27 | 255.255.255.224 | 192.168.10.64 | 192.168.10.65 | 192.168.10.94 | 192.168.10.95 |
| Guest LAN | /28 | 255.255.255.240 | 192.168.10.96 | 192.168.10.97 | 192.168.10.110 | 192.168.10.111 |
| R1–R2 link | /30 | 255.255.255.252 | 192.168.10.112 | 192.168.10.113 | 192.168.10.114 | 192.168.10.115 |
| R2–R3 link | /30 | 255.255.255.252 | 192.168.10.116 | 192.168.10.117 | 192.168.10.118 | 192.168.10.119 |

`192.168.10.120` to `192.168.10.255` (136 addresses) remain. I do not summarize them into a single prefix: the next request starts again from `.120`, on an aligned block.

Quick size check: 62 ≥ 60, 30 ≥ 28, 14 ≥ 12, 2 ≥ 2, 2 ≥ 2. The ranges `0–63`, `64–95`, `96–111`, `112–115` and `116–119` follow one another with no gap and no overlap, and stay within the `/24`.

## Checks to copy

For each row of the table:

1. Usable hosts ≥ requirement.
2. Broadcast = network + block size − 1.
3. First = network + 1, last = broadcast − 1 (classic model, not a `/31`).
4. The last octet of the network is a multiple of the block size.
5. The next row starts right after the previous broadcast.
6. Everything fits inside the parent network.

## Mistakes I watch for

- Sorting by increasing size, then being unable to fit the largest LAN.
- Forgetting network and broadcast: a requirement of 32 hosts does not fit in a `/27` (30 hosts).
- Placing a `/28` on an address that is not a multiple of 16, for example `.100`.
- Copying the parent's `/24` mask onto every LAN.
- Choosing a `/31` when the instructions ask for the `/30` model.

## Blank grid

Same parent, other requirements. I duplicate this note's file and keep only the grid.

| Name | Requirement | Block | Prefix | Network | First | Last | Broadcast |
| --- | --- | --- | --- | --- | --- | --- | --- |
| … | … | … | /… | 192.168.10.___ | … | … | … |

At the end, one sentence is enough for the remaining space: from which address to which address, and why it is not necessarily a single prefix.

## Reusing this template

1. Copy `src/content/blog/en/vlsm-ccna-worked-example.md`.
2. Change the title, the date and the problem statement.
3. Redo the sorting, the table and the six checks.
4. Keep `draft: true` until the ranges have been re-verified by hand.
