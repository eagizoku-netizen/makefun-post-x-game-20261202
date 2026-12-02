# makefun-post-x-game-20261202

[![make.fun · post-x-the-agent-builds-a-game-from-20261202-0800](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261202-0800.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261202-0800)
[![rank](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261202-0800/eagizoku-netizen/makefun-post-x-game-20261202/rank.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261202-0800)
[![reward](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261202-0800/eagizoku-netizen/makefun-post-x-game-20261202/reward.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261202-0800)

## NEON BREAKER — a tiny game built from one prompt

This game was built by an AI agent from a single prompt:

> "A tiny browser game: a neon Breakout where you move a glowing paddle with the mouse or arrow keys to bounce a ball, smash all the bricks for points, with 3 lives, and every level you clear makes the ball faster."

Move the glowing paddle, bounce the ball, smash every brick. Each brick is
10 points, and smashing several bricks in a row without the ball touching
the paddle builds a combo multiplier (up to x5). Clearing a level adds a
50-point bonus and the next level is faster. Some silver bricks on level 2+
take two hits. You have 3 lives.

## How to play

Open `game.html` in any modern browser — no build step, no server needed.

- **Mouse** — move the paddle
- **← / →** (or **A / D**) — move the paddle
- **SPACE / click** — launch the ball, restart after game over
- **R** — restart

## The video

The entry video shows the prompt, the agent writing this game, and the
finished game running, and ends with make.fun's referral card. It was posted
on X — see `POST.json` for the post.

## Entry

- Bounty: [post-x-the-agent-builds-a-game-from-20261202-0800](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800)
- `main.ts` copies `POST.json` to `/output` (Node 22, standard library only).
- License: MIT — see `LICENSE`.
