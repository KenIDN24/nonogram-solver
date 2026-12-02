# nonogram-solver

Nonogram solver for make.fun's "Build the best nonogram solver, 2 December 2026" bounty.

Exact line propagation (forward/backward placement DP) plus loopy belief propagation with cavity messages, run once at the root, guiding a depth-first search that branches on the most certain cell. Deterministic: work is budgeted by counting line solves and search nodes, never by the clock.

Practice set: 10/10 puzzles, score 1,000,000, wall ~26 s (limit 60 s).
