## Task 1 — Git Tree & Inline Blame

### Worked well

- Successfully opened the NestJS repository in CodeZero Git Tree.
- Explored the recent commit history and identified all three requested commits.
- Verified the Fastify middleware fix (`f91d8be`), testing adapter type inference (`ff26038`), and gRPC unary stream fix (`e7cd2e7`).
- Inspected commit authors and changed files using native Git commands.
- Opened `packages/core/nest-factory.ts` and observed CodeZero Inline Blame annotations.
- Compared Inline Blame author attribution with native `git blame`.
- Confirmed that the inspected lines were attributed to Betselot Kidane and commit `201dfc8`.

### Friction

- Initially, CodeZero opened the parent workspace instead of the NestJS repository.
- Git Tree could not display repository history until the correct repository folder was opened.
- Searching with an abbreviated commit description initially returned zero results.
- Native Git commands were needed to independently verify commit hashes, authors, changed files, and line-level attribution.

### Verification Commands

```bash
git log -5 --oneline

git show --format=fuller --name-status f91d8be

git show --format=fuller --name-status ff26038

git show --format=fuller --name-status e7cd2e7

git blame -L 25,45 packages/core/nest-factory.ts
```

### Overall Observation

CodeZero Git Tree provides a visual interface for exploring repository history, commits, and branches. Inline Blame helps identify the author and historical commit associated with individual lines of code.

Native Git commands provide an independent verification method for the information displayed by CodeZero.

**Result:** Native Git verification completed for all three commits. Inline Blame author attribution verified against native Git. Final comparison of all three commits inside CodeZero remains to be confirmed.