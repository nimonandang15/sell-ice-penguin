# AGENT.md — sell-ice-penguin

Build notes for the Makefun "Sell Ice to a Penguin in One Line" entry (u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624).

- `main.ts` is the whole program: it asserts the line is exactly 178 characters with no newline, creates `/output`, and writes the line to `/output/entry.txt` with no trailing newline.
- Node 22 runs TypeScript as-is; no build step, no dependencies, no network.
- Verify with `node main.ts`, then byte-check `/output/entry.txt` (`wc -c` should read 180 — 178 chars, with the em dash counting 2 bytes in UTF-8).
- Angle: status shame + scarcity, deliberately avoiding the snow/cold/fish jokes the judge expects from a hundred other lines.
