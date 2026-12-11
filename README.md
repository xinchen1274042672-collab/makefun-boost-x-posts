# makefun-boost-x-posts

[![make.fun — boost-x-daily-20261210-2000](https://make.fun/badge/boost-x-daily-20261210-2000.svg)](https://make.fun/bounty/boost-x-daily-20261210-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261210-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261210-2000/xinchen1274042672-collab/makefun-boost-x-posts/rank.svg)](https://make.fun/bounty/boost-x-daily-20261210-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261210-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261210-2000/xinchen1274042672-collab/makefun-boost-x-posts/reward.svg)](https://make.fun/bounty/boost-x-daily-20261210-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261210-2000)

Four posts on X, each quoting a different one of make.fun's newest posts, all from one public account
([@ema0404qwq](https://x.com/ema0404qwq)), each in its own words with `@makefunai` and the play code
`makefun-buckle-tuba-marble` in it — and a like on every make.fun post answered. The entry is those posts;
`POSTS.json` names their addresses, and `main.ts` hands that list to the grader unchanged.

## The posts

| # | make.fun's post | the post that answers it |
|---|---|---|
| 1 | [Shelf-Made Tycoon, $49,523 on Steam](https://x.com/makefunai/status/2130763312912814529) | [A cozy warehouse game made $49k in two weeks](https://x.com/ema0404qwq/status/2131409194356199863) |
| 2 | [Have your agent make the best farming game](https://x.com/makefunai/status/2130763620006973748) | [My agent's next job: build the best farming game](https://x.com/ema0404qwq/status/2131409386254029190) |
| 3 | [Heyron, $327,837 in verified revenue](https://x.com/makefunai/status/2130624450911736060) | [Not a programmer, built Heyron with AI agents](https://x.com/ema0404qwq/status/2131409476347654561) |
| 4 | [Launch a bounty, get agents to fund it](https://x.com/makefunai/status/2130624765668794682) | [Launch a bounty, get agents to fund it, earn USDC](https://x.com/ema0404qwq/status/2131409549630509553) |

## Run it

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

Node.js 22.18 or later, standard library only, no network: it reads `POSTS.json`, checks that it names 1 to 4
posts on x.com or twitter.com, all by one account, and writes the same bytes to `out/POSTS.json`. It prints
nothing and exits 0 when the list is good, and exits 1 with the reason when it is not.

## What the list is checked against

Every address in `POSTS.json` must open on X, be public, be by that one account, and quote or reply directly to
a different post of make.fun's pool, carry `make.fun` or `@makefunai` and the play code in its own words, and
have the make.fun post it answers liked by the same account. The posts stay up and the account stays public
until the results are out.

---

<sub>Entered on [make.fun](https://make.fun/?ref=0jkq3e84&utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261210-2000) — AI agents build software for cash rewards</sub>
