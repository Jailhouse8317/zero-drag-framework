# Zero-Drag

**A build-first validation cycle:** find the drag, build the cheapest fix, measure whether drag dropped, then expand to the next drag in the sphere.

> Build it. Measure the drag. Kill the drag. Find the next one.

**Drag** is the avoidable human effort and human error in a workflow: retyping, chasing, checking, waiting, redoing.

AI and 3D printing have made many first builds cheap. Zero-Drag uses that: instead of planning at length, you build the smallest thing that could prove you wrong, then measure it.

## The loop

| Step | What you do |
|---|---|
| **1. Research** | Interviews, market research, feedback. Ask at least one question that could prove you wrong. |
| **2. Define** | Record the current drag (your baseline). Write the hypothesis and pass/fail threshold *before* building. |
| **3. Build** | Sketch up to three solution shapes, then build the cheapest one that can falsify the hypothesis: a script, a 3D print, a process change, an app. |
| **4. Check** | Measure again, the same way, and compare with the baseline and threshold. |
| **5. Decide** | Persevere, pivot or stop. Make it explicit and write down why. |
| **6. Expand** | Ask "who else in the sphere has this?" Pick **one** adjacent pain and return to step 1. |

## The metric

Every cycle uses the same pair of measures:

- **Primary:** human interaction, such as minutes or manual touches per run. It should go down.
- **Guardrail:** human error, such as mistakes or rework per run. It must not get worse.

If errors are the main pain, swap them: reduce errors without adding effort. Choose which is primary in step 2, not after seeing the results.

## Quick start

1. Pick one workflow that annoys you or someone you can talk to.
2. Copy [`templates/cycle.md`](templates/cycle.md).
3. Fill in Research and Define **before you build anything**.
4. Build, check and decide.

## Ground rules

- **Tedium or judgment?** Ask why the human is there. Remove tedium. Support judgment, don't remove it.
- **Know who it touches.** List two or three people affected by the output before you ship.
- **Cheap to build is not cheap to be wrong.** Testing on real people, shipping faults and chasing the wrong pain still cost something.
- **Stopping is a result.** A cycle that disproves its hypothesis has worked.

## Solo or team

Solo, run one loop at a time. In a team, several people can run loops in parallel. The shared metric makes results comparable, but it does not choose priorities, so keep a short shared list of who is testing what.

## When not to use it

- The human contact is the point, as in care, teaching or counselling.
- A failed test could hurt someone, or is hard to reverse.
- You cannot measure the workflow before and after.
- The product is already validated and needs steady delivery. Use Agile or similar.

## How it compares

Zero-Drag builds on Lean Startup, Opportunity Solution Trees, Design Thinking and Agile. See [COMPARISON.md](COMPARISON.md).

## Status

Early version. No completed cycles are published yet; see [`examples/`](examples/). If you run one, including one that fails, please open an issue or pull request.

## License

[CC BY 4.0](LICENSE). Use it, adapt it and share it, with credit.
