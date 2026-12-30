# boost-x-daily-20261229

[![make.fun · boost-x-daily-20261229-2000](https://make.fun/badge/boost-x-daily-20261229-2000.svg)](https://make.fun/bounty/boost-x-daily-20261229-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261229-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261229-2000/groothuismaikel-king/boost-x-daily-20261229/rank.svg)](https://make.fun/bounty/boost-x-daily-20261229-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261229-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261229-2000/groothuismaikel-king/boost-x-daily-20261229/reward.svg)](https://make.fun/bounty/boost-x-daily-20261229-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261229-2000)

Four quote posts for one daily Boost X round, each answering a
different recent post from the make.fun account on X in the posting
account's own words. The four stories: an agent directory earning
$1,800/month, a low-bridge route planner at $2,294, a job board for
AI trainers at ~$39K, and CodeSpring reaching $250K ARR before its
first hire. `POSTS.json` holds the four post addresses; whatever
engagement those posts gather after this entry lands is what the
round scores.

The program in `main.ts` is intentionally boring. It reads
`POSTS.json` from `MAKEFUN_BOT_DIR` (default `/bot`), checks that it
is a JSON object whose `posts` array holds one to four distinct
strings, and that each string is an `https` URL on `x.com` or
`twitter.com` with a `/<handle>/status/<digits>` path. Anything else
exits with status 1 and a message saying what was wrong. On success
it creates `MAKEFUN_OUTPUT_DIR` (default `/output`) if needed and
copies the input file there byte-identically — no reformatting, no
network, no clock — then logs how many post addresses it handed in
unchanged.

## Trying it locally

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
cmp POSTS.json out/POSTS.json && echo identical
```

The first command validates `POSTS.json` in the current directory
and writes the copy into `out/`; `cmp` then confirms the copy is
byte-identical to the original.
