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

## Good for prototyping with AI and 3D printing

Zero-Drag works best when a first version takes hours or days, not months. AI tools and 3D printers make that possible for both software and physical fixes.

These are illustrations of what a cycle could look like, not completed results:

| Built with | Drag | Cheapest test | What to measure |
|---|---|---|---|
| **AI** | Retyping details from emails into a spreadsheet | A small AI-written script that fills in the rows for a person to check | Minutes per batch, wrong entries |
| **AI** | Answering the same questions again and again | A simple assistant that drafts replies from an existing FAQ | Minutes per reply, replies needing correction |
| **3D printing** | Lining up parts by hand before drilling or gluing | A printed jig that holds them in place | Minutes per part, misaligned parts |
| **3D printing** | Hunting for tools, or putting them back in the wrong place | A printed holder with a labelled slot for each tool | Time to find a tool, misplaced tools |
| **Both** | Checking a reading by hand several times a day | A sensor in a printed case, with AI-written code that logs it | Manual checks per day, missed readings |

Two cautions: check AI output before relying on it, and don't use a printed prototype where a break could hurt someone.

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

## How it differs from other frameworks

| Framework | Shape | When you build | How you judge success | Best for |
|---|---|---|---|---|
| **Zero-Drag** | Research → Define → Build → Check → Decide → Expand | Early, after a short research step and up to three solution shapes | Fixed: human effort and error, against a baseline | Testing a fix for a workflow |
| **Design Thinking** | Empathize → Define → Ideate → Prototype → Test | After exploring many ideas | User feedback on prototypes | Problems that are unclear or centred on people's needs |
| **Double Diamond** | Discover → Define → Develop → Deliver | In the second diamond, once the problem is defined | Set by each project | Exploring the problem widely, then the solution |
| **Lean Startup** | Build → Measure → Learn | Early, as a minimum viable product | Chosen for each business assumption | Testing a business model |
| **Opportunity Solution Tree** | Outcome → Opportunities → Solutions → Tests | When testing assumptions behind a solution | Progress on a chosen outcome | Choosing between many opportunities |
| **Agile** | Short, repeated delivery cycles | Continuously | Working product and user feedback | Delivering and improving a product |

**The main difference:** Design Thinking and Double Diamond deliberately explore widely before narrowing down. Zero-Drag keeps exploration short and lets a cheap build do more of the learning. That is faster when the pain is already visible, but riskier when you don't yet understand the problem. In that case, start with one of the others.

**Zero-Drag or Lean Startup?** Zero-Drag asks "does this fix work?" Lean Startup asks "is there a business in it?" Zero-Drag is strongest for internal tools and workflows, where you can measure before and after. If you plan to sell the fix, use Lean Startup to test demand and pricing.

These are simplified summaries, and teams adapt all of them. See [COMPARISON.md](COMPARISON.md) for what Zero-Drag borrows from each.

## Status

Early version. No completed cycles are published yet; see [`examples/`](examples/). If you run one, including one that fails, please open an issue or pull request.

## License

[CC BY 4.0](LICENSE). Use it, adapt it and share it, with credit.
