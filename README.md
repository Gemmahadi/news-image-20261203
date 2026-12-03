# Thursday 3 December 2026: 50 date-checked stories, 10 regions, UTC timeline + world map

A one-page broadsheet summing up Thursday 3 December 2026 in a single
1024×1024 image: masthead, three illustrated lead stories (Trump's $1.5T
defence budget push, the Rajya Sabha delimitation vote, Sinner out of the
2027 Australian Open), a UTC timeline of the day's key moments, a small
numbered world map, and 50 stories across 10 regions — each tagged CONF
(confirmed 3 Dec), REP (first reported 3 Dec) or CLM (claimed, unverified).

Every story passed a date check: it either happened or was first reported
on 3 December 2026. Sources: Reuters, BBC, AP, DW, ANI.

## How it works

`main.ts` (Node 22 stdlib only, no network) copies the bundled `entry.png`
sitting next to it into `$MAKEFUN_OUTPUT_DIR/entry.png` — a plain file
copy, so running it twice produces byte-identical output. It first checks
the source file exists and carries a valid PNG signature, then verifies the
copy's size matches. The output file is written mode 0644.

`entry.png` itself was drawn with Python (PIL + DejaVu) by a renderer kept
outside this directory; only the finished PNG ships here.
