# 💨 Zero-Drag

**A build-first validation cycle:** find the drag, build the cheapest fix, measure whether drag dropped, then expand to the next drag, or to more people who need the fix.

> Build it. Measure the drag. Kill the drag. Find the next one.

**Drag** is the avoidable human effort and human error in a workflow: retyping, chasing, checking, waiting, redoing.

AI and 3D printing have made many first builds cheap. Zero-Drag uses that: instead of planning at length, you build the smallest thing that could prove you wrong, then measure it.

## 🔁 The loop

🔍 **Research** → 🎯 **Define** → 🔨 **Build** → 📏 **Check** → 🚦 **Decide** → 🌱 **Expand** → 🔁 repeat

| Step | What you do |
|---|---|
| 🔍 **1. Research** | Interviews, market research, feedback. Ask at least one question that could prove you wrong. |
| 🎯 **2. Define** | Record the current drag (your baseline). Write the hypothesis and pass/fail threshold *before* building. Note what is likely to change and what data the fix will touch. |
| 🔨 **3. Build** | Sketch up to three solution shapes, then build the cheapest one that can falsify the hypothesis: a script, a 3D print, a process change, an app. |
| 📏 **4. Check** | Measure again, the same way, and compare with the baseline and threshold. |
| 🚦 **5. Decide** | Persevere, pivot or stop. Make it explicit and write down why. Before you persevere, run the [upkeep check](#-the-upkeep-check). |
| 🌱 **6. Expand** | Choose **one** direction: a new pain nearby, or business exploration for the fix you have. Return to step 1. |

## 🚀 Quick start

1. Pick one workflow that annoys you or someone you can talk to.
2. Copy [`templates/cycle.md`](templates/cycle.md).
3. Fill in Research and Define **before you build anything**.
4. Build, check and decide.

## 🌱 Two ways to expand

| Direction | Ask | Next cycle tests |
|---|---|---|
| 🩹 **Next pain** | What other drag is close to this one? | A new fix, using the same drag metric |
| 💼 **Business exploration** | Who else could benefit from this fix, and would they pay? | New users, demand or pricing |

Explore the business side once the fix has passed its check. Test one question at a time:

- 👋 **New users:** does the fix reduce drag for a different group too?
- 🙋 **Demand:** will they sign up, switch or commit to a trial?
- 💰 **Pricing:** which structure will they actually pay for, such as one-off, subscription, per use or per team? The time and errors saved give you a starting point for the price.

## 📏 The metric

Every cycle that tests a fix uses the same pair of measures:

- **Primary:** human interaction, such as minutes or manual touches per run. It should go down.
- **Guardrail:** human error, such as mistakes or rework per run. It must not get worse.

If errors are the main pain, swap them: reduce errors without adding effort. Choose which is primary in step 2, not after seeing the results.

Demand and pricing cycles need a different measure, because lower drag doesn't prove anyone will pay. Set a threshold for what people *do*, such as sign-ups, pre-orders or payments, not what they say they would do.

## 🔧 The upkeep check

A fix that is hard to maintain creates new drag. Requirements change, software needs updates and parts wear out. So count upkeep in the result:

> **Net drag saved = drag removed - effort to keep the fix working**

A prototype doesn't need to be built to last. Once it passes its test, and before people rely on it, answer these:

| Question | What good looks like |
|---|---|
| 👤 **Owner:** who looks after it? | A named person, and someone else who could take over |
| 🔄 **Change:** what happens when requirements change? | Likely changes are settings or small edits, not a rebuild |
| 🔒 **Security:** what data and access does it have? | Only what it needs, with no passwords or keys in the code |
| 📦 **Updates:** what does it depend on? | Tools, services and parts are listed, with a date to review them |
| 🚨 **Failure:** what happens when it breaks? | Someone notices, and there is a manual way to carry on |

If the answers are weak, simplify or rebuild the fix before rolling it out. If upkeep costs more than the drag it removes, pivot or stop.

> 🔒 **Don't leave security until this check if the test uses real data.** Use made-up data where you can. Otherwise, protect the real data from the first test.

**After rollout, check again** on a set date, and whenever requirements, users or a key dependency change. If drag has crept back, start a new cycle.

## 🤖 Good for prototyping with AI and 3D printing

Zero-Drag works best when a first version takes hours or days, not months. AI tools and 3D printers make that possible for both software and physical fixes.

These are illustrations of what a cycle could look like, not completed results:

| Built with | Drag | Cheapest test | What to measure |
|---|---|---|---|
| 🤖 **AI** | Retyping details from emails into a spreadsheet | A small AI-written script that fills in the rows for a person to check | Minutes per batch, wrong entries |
| 🤖 **AI** | Answering the same questions again and again | A simple assistant that drafts replies from an existing FAQ | Minutes per reply, replies needing correction |
| 🧊 **3D printing** | Lining up parts by hand before drilling or gluing | A printed jig that holds them in place | Minutes per part, misaligned parts |
| 🧊 **3D printing** | Hunting for tools, or putting them back in the wrong place | A printed holder with a labelled slot for each tool | Time to find a tool, misplaced tools |
| 🤝 **Both** | Checking a reading by hand several times a day | A sensor in a printed case, with AI-written code that logs it | Manual checks per day, missed readings |

> 💡 **Two cautions:** check AI output before relying on it, and don't use a printed prototype where a break could hurt someone.

## 📌 Ground rules

- **Tedium or judgment?** Ask why the human is there. Remove tedium. Support judgment, don't remove it.
- **Know who it touches.** List two or three people affected by the output before you ship.
- **Cheap to build is not cheap to be wrong.** Testing on real people, shipping faults and chasing the wrong pain still cost something.
- **Stopping is a result.** A cycle that disproves its hypothesis has worked.

## 👥 Solo or team

Solo, run one loop at a time. In a team, several people can run loops in parallel. The shared metric makes results comparable, but it does not choose priorities, so keep a short shared list of who is testing what and go through it at each check-in.

## 📅 Check-ins and showcases

| | 👥 Team check-in | 🎤 Stakeholder and customer showcase |
|---|---|---|
| **Who** | People working on the cycles | People who use, pay for, approve or are affected by the fix |
| **When** | On a regular schedule | When a checkpoint is met, or on the agreed deadline, whichever comes first |
| **Purpose** | Stay on track and remove blockers | Show something real, get feedback and agree decisions |

### 👥 Team check-ins

Hold a short, regular check-in while cycles are running, so problems surface before the check date. Weekly for about 15 minutes is a good start. For cycles of only a few days, one midway is enough. If you work solo, do it with your cycle notes.

For each running cycle, ask:

1. 📍 **Progress:** which step is it on, and what changed since last time?
2. 🧱 **Blockers:** what is in the way, and who can help?
3. 🔄 **Changes:** have the requirements, users or risks changed?
4. 🚦 **Next move:** continue, adjust, or stop early?

Leave with one next action and one owner for each cycle.

- **Adjust the plan, not the goalposts.** You can change the build, scope or dates. If the pass/fail threshold has to change, write down why and measure again.
- **Keep meetings from becoming drag.** If there is nothing to decide, send a short written update instead.
- **Keep fixes in view.** Once a month, look at fixes already in use and any upkeep reviews that are due.

### 🎤 Stakeholder and customer showcases

Agree the checkpoints and deadline in step 2, so everyone knows when they will see something. Useful checkpoints are:

- 🔨 **Build ready:** show the working prototype before testing it.
- 📏 **Results in:** show the result against the baseline and threshold, including what didn't work.
- 🚦 **Before rollout:** show the upkeep check and agree who owns the fix.

Small cycles may need only one. At each showcase, show the real thing where you can, ask for feedback, and confirm any decision you need.

- **If the deadline arrives first,** show what you have, say what isn't done, and agree the next step.
- **Don't wait for a checkpoint** if something affects them now, such as a security problem, a missed deadline or a big change in cost or scope.
- **This doesn't replace research or testing.** You still talk to users in step 1 and test with them in step 4.

## 🚫 When not to use it

- The human contact is the point, as in care, teaching or counselling.
- A failed test could hurt someone, or is hard to reverse.
- You cannot measure the workflow before and after.
- The product is already validated and needs steady delivery. Use Agile or similar.

## 🧭 How it differs from other frameworks

| Framework | Shape | When you build | How you judge success | Best for |
|---|---|---|---|---|
| **Zero-Drag** | Research → Define → Build → Check → Decide → Expand | Early, after a short research step and up to three solution shapes | Human effort and error against a baseline; user commitment when exploring the business side | Testing a fix for a workflow, then who else needs it |
| **Design Thinking** | Empathize → Define → Ideate → Prototype → Test | After exploring many ideas | User feedback on prototypes | Problems that are unclear or centred on people's needs |
| **Double Diamond** | Discover → Define → Develop → Deliver | In the second diamond, once the problem is defined | Set by each project | Exploring the problem widely, then the solution |
| **Lean Startup** | Build → Measure → Learn | Early, as a minimum viable product | Chosen for each business assumption | Testing a business model |
| **Opportunity Solution Tree** | Outcome → Opportunities → Solutions → Tests | When testing assumptions behind a solution | Progress on a chosen outcome | Choosing between many opportunities |
| **Agile** | Short, repeated delivery cycles | Continuously | Working product and user feedback | Delivering and improving a product |

**The main difference:** Design Thinking and Double Diamond deliberately explore widely before narrowing down. Zero-Drag keeps exploration short and lets a cheap build do more of the learning. That is faster when the pain is already visible, but riskier when you don't yet understand the problem. In that case, start with one of the others.

**Zero-Drag or Lean Startup?** Zero-Drag asks "does this fix work?" Lean Startup asks "is there a business in it?" Zero-Drag is strongest for internal tools and workflows, where you can measure before and after. Its Expand step can then take a proven fix into early business exploration: new users, demand and pricing. If the whole business model is uncertain, or you are starting from a market rather than a workflow, use Lean Startup.

These are simplified summaries, and teams adapt all of them. See [COMPARISON.md](COMPARISON.md) for what Zero-Drag borrows from each.

## 🚧 Status

Early version. No completed cycles are published yet; see [`examples/`](examples/). If you run one, including one that fails, please open an issue or pull request.

## 📄 License

[CC BY 4.0](LICENSE). Use it, adapt it and share it, with credit.
