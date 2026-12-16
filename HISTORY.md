# MergeChess development history

These annotated tags preserve the project before the move to `main`.
Each name identifies a snapshot. Some experiments diverged from the line
that reached production.

| Original branch names | Archive tag | Commit |
| --- | --- | --- |
| `temp` | `archive/01-webrtc-prototype` | [c70adfe](https://github.com/mapcrafter2048/chess-game/commit/c70adfed9921217f5b654e28e7dfe86feb5bbf5c) |
| `p2p` | `archive/02-p2p-multiplayer` | [8a0f870](https://github.com/mapcrafter2048/chess-game/commit/8a0f87063132172f33009afe7c3b11ef0133d1bc) |
| `engine` | `archive/03-engine` | [9f6795a](https://github.com/mapcrafter2048/chess-game/commit/9f6795add3576086297666f8c6e6cb15fb5d7ed7) |
| `v1.0` | `archive/04-v1-deployment` | [6dc2e62](https://github.com/mapcrafter2048/chess-game/commit/6dc2e62563f2bc95bc13feb17dd62f2a7690ebc7) |
| `latency` | `archive/05-latency` | [6b45b98](https://github.com/mapcrafter2048/chess-game/commit/6b45b984cebc7c0675ca5e496fd35724148af309) |
| `cloudfare`, `cloudflare` | `archive/06-cloudflare-turn` | [2f4187c](https://github.com/mapcrafter2048/chess-game/commit/2f4187cef1491825e5bdd06c999b90e6b4e75440) |
| `next-migration` | `archive/07-nextjs-migration` | [0461cd9](https://github.com/mapcrafter2048/chess-game/commit/0461cd9160ad970b168d916cb0c41b4ba38e5849) |
| `Cloudflare/testing` | `archive/08-time-controls` | [f9c50fd](https://github.com/mapcrafter2048/chess-game/commit/f9c50fd945c1f5b5aaa5a6f6b242c797a4fd12fb) |
| `Next-features`, `optimizations` | `archive/09-rematch-timers` | [c9f80b3](https://github.com/mapcrafter2048/chess-game/commit/c9f80b34d5d61a6a92bd209235d83ab47251e599) |
| `Double-tap` | `archive/10-double-tap` | [eb9eb8a](https://github.com/mapcrafter2048/chess-game/commit/eb9eb8acae0640f038ff469fa6e6633197fb925d) |
| `feature/rematch+gestures+resign` | `archive/11-game-controls` | [8b79d11](https://github.com/mapcrafter2048/chess-game/commit/8b79d1119e208448aad5289d6ed1b4116d3e438d) |
| `feature/new-UI` | `archive/12-new-ui` | [4ca608a](https://github.com/mapcrafter2048/chess-game/commit/4ca608a8ba4f4c0e3f6f626e591fbb180bd2f2f5) |

The Cloudflare TURN and Double-tap experiments each preserve a commit
outside the production history. The new UI snapshot marks the production
commit used to create `main`.

## Explore an old version

Fetch the tags and inspect a milestone without changing your working tree.

```sh
git fetch origin --tags
git show --no-patch archive/02-p2p-multiplayer
git worktree add --detach ../mergechess-p2p archive/02-p2p-multiplayer
```

To resume work there, run `git switch -c feature/revisit-p2p` inside the
new worktree. Leave the original archive tag in place.
