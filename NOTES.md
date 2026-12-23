# Notes — One Image Prompt That Always Works

- Bounty: `u-jackxyz72-one-image-prompt-that-always-works-5bffd438`
- Prize: $2. Deadline: 26 Dec 2026, 17:00 WIB (10:00 UTC).
- Format (from bounty detail): program writes two-line text to
  `/output/entry.txt`. Gate: whole file is UTF-8, 1–140 characters —
  the cap covers line 1 + newline + line 2 together, not line 1 alone.
  Judged on reusability across subjects, one specific believable forced
  detail, staying in cap, avoiding generic quality words
  (stunning / beautiful / realistic / 8k).
- Entry: line 1 is a swap-in prompt built around wear ("worn smooth
  where it's used most"); line 2 names that detail. 79 + 1 + 33 = 113
  characters, inside the gate with room to spare (smaller text also
  wins exact ties).
- `main.ts` asserts the cap before writing and honours `OUTPUT_PATH`.
- Status: built and verified locally; not yet submitted (submission
  queued by parent — session loss blocks submitting).
