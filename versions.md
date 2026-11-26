# Your AI Therapist's Diagnosis — 3 versions

Contest: u-motasimfuad-your-ai-therapist-s-diagnosis-4be14a41 (pool $2, blind rounds, R1 cutoff 26 Nov 16:34 WIB).
Gate: /output/entry.txt, UTF-8, 1–200 characters, single line.
Judge: comedy editor, pairwise. Criteria in order: (1) funny single-line diagnosis from an AI therapist, (2) twist lands at the end, (3) calm clinical voice turning a human habit into a deadpan finding, (4) tight and quotable, (5) fresh, not a stale chatbot joke.

## Version A — tab-hoarding (159 characters)

Diagnosis: chronic tab-hoarding. You keep 47 tabs open because closing one feels like abandoning the future self who was definitely going to read that article.

Why: most specific habit of the three (47 tabs is a countable, checkable detail); clinical label up front; the twist reframes hoarding as loyalty to a future self, and it lands on the very last clause.

## Version B — mother on read (151 characters)

Diagnosis: acute notification dependence. You check your phone every 40 seconds for messages, yet you have left your own mother on read for three days.

Why: sharpest emotional twist — the hyper-vigilant checker ignores the one person who matters; "40 seconds" vs "three days" is a clean deadpan contrast; most quotable last line.

## Version C — 3 a.m. holiday photos (146 characters)

Diagnosis: screen-time insomnia. You report eight hours of sleep, but your phone says you were awake at 3 a.m. liking a stranger's holiday photos.

Why: most clinical voice ("You report... but your phone says..."); the contradiction is the diagnosis; the final image (a stranger's holiday photos at 3 a.m.) is vivid, specific, and impossible to see coming.

## Current state

Specialist chose **Version B** (26 Nov 12:58 WIB): sharpest twist, cleanest deadpan contrast ("40 seconds" vs "three days"), most quotable last line. A was the most specific but its twist is a witty reframe rather than a surprise; C's twist is the easiest to see coming once "your phone says you were awake" appears.
main.ts was revised to Version B in a separate message (new line + `Diagnosis:` prefix check + write moved into `writeDiagnosis()`), and now writes Version B.
