# Judge rubric

Score each draft 1 to 5 on every line (5 = best on page 1 of Google today, 3 = fine but ordinary, 1 = fails). Total out of 50. Below 38 goes back for a rewrite.

| # | Criterion | What a 5 looks like |
|---|---|---|
| 1 | Answers the search | The first two paragraphs answer exactly what someone typing the primary phrase wants. No warm-up. |
| 2 | Information gain | Has the brief's gain items and at least one thing a reader cannot find in the top results. |
| 3 | Usefulness | A service business owner could act on it today: steps, a checklist, a decision table, or questions to ask. |
| 4 | Accuracy | No claim that is wrong, out of date, or unsupported. Numbers have a source or are clearly labeled examples. |
| 5 | Specific, not generic | Concrete situations (a plumber's Monday 8 a.m. call rush, a quote that went cold), not "businesses of all sizes". |
| 6 | Voice | Plain, confident, human. No filler (leverage, seamless, unlock, in today's fast-paced world), no hype. |
| 7 | Structure | Short sections, H2s a reader can scan, paragraphs under 90 words, one list where it helps. |
| 8 | Search basics | Primary phrase in the title, first paragraph, one H2 and the description; secondaries once each; never stuffed. |
| 9 | Brand rules | Everything in CLAUDE.md "Writing rules": no em dashes, US spelling, AI Receptionist, no invented stats or stories, compliance as general principles. |
| 10 | Next step | Ends with a clear, low-pressure next step linking the service page and /contact; links read naturally. |

Return:

```
X: [scores 1-10], total
Y: [scores 1-10], total
Winner: X or Y
Merge from the loser: <section or line, and why it is better>
Must fix in the winner: <list>
```
