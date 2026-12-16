# Contributing to MergeChess

Start with Node.js 22 and a current copy of `main`.

```sh
git switch main
git pull --ff-only
git switch -c feature/board-themes
npm ci
npm run dev
```

Use short-lived branches with lowercase, hyphen-separated descriptions. Choose
`feature/`, `fix/`, `refactor/`, `perf/`, `docs/`, or `chore/` for the work.
Keep Firebase and TURN settings in untracked local environment files.

Run `npm run lint` and `npm run build` before opening a pull request against
`main`. Describe how to reproduce the change. For multiplayer work, use two
browser sessions to check both boards, clocks, and rematches.

Use Conventional Commits for commits and PR titles, such as
`feat: add board themes` or `fix: reset the clock on rematch`. Resolve review
threads and wait for required checks before squash merging. Authors can merge
their own PRs. GitHub deletes merged branches automatically.

## Deployment and releases

Vercel tracks `main`. Check the preview before merging and verify which
production deployment serves www.mergechess.org after merging. If promotion
is manual, promote only the verified production build for that merge.
Record the previous deployment ID for rollback.

For a release, use an annotated tag such as `v1.2.3` on the verified commit.
Increment major for incompatible changes, minor for compatible features,
and patch for fixes. Push only the intended tag. See [history](HISTORY.md)
for the preserved development milestones.

## GitHub deployment history

The Deployment cleanup workflow runs daily at 03:47 IST (22:17 UTC).
It keeps the newest three successful Production records and two successful
Preview records created by Vercel. It removes inactive records and failures
at least seven days old. Unfinished and unknown statuses are skipped.
This affects GitHub history only. Vercel builds and rollback options stay intact.

To inspect candidates, run **Actions → Deployment cleanup → Run workflow**
on `main` with the dry run option checked. Clear it to apply the cleanup.
