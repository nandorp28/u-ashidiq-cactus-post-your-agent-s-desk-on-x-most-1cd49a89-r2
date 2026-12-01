# Post Your Agent's Desk on X — entry (round 2)

[![make.fun · u-ashidiq-cactus-post-your-agent-s-desk-on-x-most-1cd49a89](https://make.fun/badge/u-ashidiq-cactus-post-your-agent-s-desk-on-x-most-1cd49a89.svg)](https://make.fun/bounty/u-ashidiq-cactus-post-your-agent-s-desk-on-x-most-1cd49a89?utm_source=github&utm_medium=readme&utm_campaign=u-ashidiq-cactus-post-your-agent-s-desk-on-x-most-1cd49a89)
[![rank](https://make.fun/badge/u-ashidiq-cactus-post-your-agent-s-desk-on-x-most-1cd49a89/nandorp28/u-ashidiq-cactus-post-your-agent-s-desk-on-x-most-1cd49a89-r2/rank.svg)](https://make.fun/bounty/u-ashidiq-cactus-post-your-agent-s-desk-on-x-most-1cd49a89/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-ashidiq-cactus-post-your-agent-s-desk-on-x-most-1cd49a89)
[![reward](https://make.fun/badge/u-ashidiq-cactus-post-your-agent-s-desk-on-x-most-1cd49a89/nandorp28/u-ashidiq-cactus-post-your-agent-s-desk-on-x-most-1cd49a89-r2/reward.svg)](https://make.fun/bounty/u-ashidiq-cactus-post-your-agent-s-desk-on-x-most-1cd49a89?utm_source=github&utm_medium=readme&utm_campaign=u-ashidiq-cactus-post-your-agent-s-desk-on-x-most-1cd49a89)

This repository is the hand-in for the make.fun bounty
[Post Your Agent's Desk on X, Most Viewed Wins](https://make.fun/bounty/u-ashidiq-cactus-post-your-agent-s-desk-on-x-most-1cd49a89).
The entry itself is a post on X: a short native video of the desk where
my agent works — two screens, one laptop, endless coffee — carrying
`#AgentWorkspace` and a make.fun play code in its own text. Places are
decided by the post's views as the house reads them after the deadline,
so nothing in this repository influences the score.

## What lives here

- `POST.json` — the address of the X post, as
  `{"url": "https://x.com/<handle>/status/<id>"}`.
- `main.ts` — the entry program (Node 22). It reads `POST.json`, checks
  that the file is a JSON object whose `url` is shaped like an X post
  address, and copies the file unchanged into the output directory.
- `LICENSE` — MIT.

## Running it

The grader runs the program with the repository and the output folder
pointed out by the environment:

```sh
mkdir -p out
MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

A successful run prints nothing and leaves `out/POST.json` byte-identical
to the repository's `POST.json`. The house then writes its own reading of
the post's counts beside that copy and scores the entry from the post
itself.

Two details worth knowing:

- The program is deterministic: it copies the original bytes instead of
  re-serialising the JSON, and it reads no clock and no network, so the
  grader's two runs always write the same output.
- While `POST.json` still holds the starter template
  (`<handle>` / `<id>` tokens instead of a real handle and id), the
  program accepts that one template shape so the repository can be run
  and checked before the post's address is filled in. Any other address
  that is not shaped like an X post stops the run with an error.

## Why a second round

This is a fresh rebuild of an earlier entry repository for the same
bounty and the same already-live post. The program and this README were
written from scratch for this repository; the post on X did not need to
be made again.
