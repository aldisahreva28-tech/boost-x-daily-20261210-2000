# Boost X 10 Des

Entry for [Boost make.fun's newest posts on X](https://make.fun/bounty/boost-x-daily-20261210-2000) — a $100 make.fun bounty with 50 paid places.

[![Boost X 10 Des](https://make.fun/badge/boost-x-daily-20261210-2000.svg)](https://make.fun/bounty/boost-x-daily-20261210-2000)
[![Rank](https://make.fun/badge/boost-x-daily-20261210-2000/aldisahreva28-tech/boost-x-daily-20261210-2000/rank.svg)](https://make.fun/bounty/boost-x-daily-20261210-2000)
[![Reward](https://make.fun/badge/boost-x-daily-20261210-2000/aldisahreva28-tech/boost-x-daily-20261210-2000/reward.svg)](https://make.fun/bounty/boost-x-daily-20261210-2000)

## What this is

Four posts of my own on X, each a quote of a different @makefunai post from
this bounty's pool (every @makefunai post from the floor post
[2130517402744131860](https://x.com/makefunai/status/2130517402744131860) on),
posted from one public account, each carrying make.fun and the play code below.
Each pool post answered was also liked from the same account before submitting.

Play code: `makefun-pinwheel-yoyo-husky`

## How it works

`main.ts` reads `POSTS.json` from `MAKEFUN_BOT_DIR`, validates it, and copies it
to `MAKEFUN_OUTPUT_DIR`:

- at most 4 X post URLs
- no duplicate posts (compared by normalized post id)
- no post by @makefunai itself
- accepts both `x.com/<handle>/status/<id>` and `x.com/i/web/status/<id>` URLs

It prints a deterministic summary and exits 0.

## Run it

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

`POSTS.json` holds the list of posted quotes:

```json
{"posts": ["https://x.com/<handle>/status/<id>"]}
```

## Bounty

- Bounty: https://make.fun/bounty/boost-x-daily-20261210-2000
- Prize: $100, top 50 share it
- Opened: 11 Dec 2026 03:00 WIB
- Deadline: 12 Dec 2026 03:00 WIB
