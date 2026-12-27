# 💨 Zero-Drag

<a href="https://jailhouse8317.github.io/zero-drag-framework/"><img src="docs/images/website-button.svg" alt="Open the Zero-Drag website" width="880"></a>

**A fast, prototype-first framework for proving new ideas.** Find the root cause, build the cheapest thing that could prove you wrong, measure it, then show people the result.

> A vision worth sharing, a prototype worth using.

Zero-Drag is for innovation projects where nobody knows the solution yet. You have a vision to share, and a working prototype gives people a reason to believe in it. The two go hand in hand: your presentation explains the idea, and the prototype backs it up. Zero-Drag takes you from an idea to a small-scale prototype tested in the lab ([TRL 4](#-how-far-it-goes-trl-1-to-4)).

📖 **Easier to read on the website:** [the docs](https://jailhouse8317.github.io/zero-drag-framework/guide/) and [the spec-driven workflow, and why it helps with AI and teams](https://jailhouse8317.github.io/zero-drag-framework/spec-driven-workflow.html).

**Drag** is the avoidable human effort and human error that a problem causes: retyping, chasing, checking, waiting, redoing.

## 🔁 The loop

🔍 **Research** → 🎯 **Define** → 🔨 **Build** → 📏 **Check** → 🚦 **Decide** → 🌱 **Expand** → 🔁 repeat

| Step | What you do |
|---|---|
| 🔍 **1. Research** | Talk to people and watch the problem happen. Keep asking "why?" until you reach a likely root cause. Ask at least one question that could prove you wrong. |
| 🎯 **2. Define** | Write the root cause, your hypothesis and the pass/fail threshold *before* building. Record how things work today (your baseline). Agree the phases and deadline, and start the [PRD](#-spec-driven-one-prd-for-people-and-ai). |
| 🔨 **3. Build** | Sketch up to three solution shapes, including at least one that doesn't exist yet. Choose the cheapest one that can test the hypothesis, finish its PRD, then build from it. |
| 📏 **4. Check** | Test it and compare the result with the threshold and baseline. Did it fix the cause or only the symptom? |
| 🚦 **5. Decide** | Persevere, pivot or stop, and write down why. Before people rely on it, run the [upkeep check](docs/after-the-prototype.md#-the-upkeep-check). |
| 🌱 **6. Expand** | Choose **one** direction: the next TRL, a [related problem, or business exploration](docs/after-the-prototype.md#-three-ways-to-expand). Return to step 1. |

## 🗂️ Which document for which stage

Zero-Drag uses two documents. The **cycle notes** ask "is this idea worth it?" The **PRD** says "what are we building, and who is doing what?" The one in **bold** is the main one for that stage.

| Stage | 💨 Cycle notes ([template](templates/cycle.md)) | 📋 PRD ([template](templates/prd.md)) |
|---|---|---|
| 🔍 **1. Research** | **Problem, root cause and evidence** | Not needed yet |
| 🎯 **2. Define** | **Baseline, hypothesis and pass threshold** | Start it: goal and scope |
| 🔨 **3. Build** | Solution shapes, and which one you chose | **Parts, owners and progress** |
| 📏 **4. Check** | **Results against the threshold** | Mark each part done once it is checked |
| 🚦 **5. Decide** | **Persevere, pivot or stop, and why** | Update it if the plan changes |
| 🌱 **6. Expand** | **Where to go next, then new notes for the next cycle** | Keep the same PRD and update it |

- **Working solo on a quick test?** The cycle notes may be all you need.
- **Working in a team?** Use both. Write new cycle notes for each cycle, and keep one PRD throughout.

## 🚀 Quick start

1. Pick one problem and find its likely root cause.
2. Copy [`templates/cycle.md`](templates/cycle.md), or [fill it in online](https://jailhouse8317.github.io/zero-drag-framework/template.html).
3. Fill in Research and Define **before you build anything**.
4. In a team, or if the build has several parts or AI is doing much of it, copy [`templates/prd.md`](templates/prd.md) too, or [fill it in online](https://jailhouse8317.github.io/zero-drag-framework/prd.html).
5. Build, check, decide, and show people what happened.

## 💡 Why I made this

I found Design Thinking and Double Diamond too slow, with a lot of back and forth. People often don't know what they want. They keep thinking of solutions that already exist, or look only at the surface of the issue and miss what is causing it. The result is often a band-aid fix.

AI and 3D printing have made prototypes much faster and cheaper to build. So instead of discussing an idea for months, you can build a small version and see whether it works.

## 📈 How far it goes: TRL 1 to 4

Technology Readiness Levels (TRLs) run from 1 to 9 and describe how mature a technology is. Zero-Drag covers the early part, up to TRL 4.

| TRL | In plain words | In Zero-Drag |
|---|---|---|
| **1** | The basic principles are known | Research: check that the science behind the idea is sound |
| **2** | There is a concept for using them | Research and Define: root cause, hypothesis and threshold |
| **3** | A proof of concept shows the key part can work | First cycles: build and check the riskiest part on its own |
| **4** | The main parts work together in the lab | Later cycles: build and check a small-scale prototype |
| **5 to 9** | Tested in realistic conditions, then proven in real use | Beyond Zero-Drag: hand over to engineering and product development |

Moving up usually takes several cycles, not one. A "lab" can be a workbench or any controlled test space, as long as you record the conditions and results. **Passing TRL 4 proves the idea works at small scale. It doesn't mean the product is ready to use.**

The level descriptions are simplified. See [NASA's TRL definitions](https://esto.nasa.gov/trl) for the full version.

## 📏 What to measure

Prove these in order:

1. **Does it work?** Set a technical threshold, such as "reads the sensor correctly in 9 out of 10 tests".
2. **Does it reduce drag?** Compare it with how people cope with the problem today.
   - **Primary:** human interaction, such as minutes or manual touches. It should go down.
   - **Guardrail:** human error, such as mistakes or rework. It must not get worse.

If errors are the main problem, swap the primary and guardrail. If you are testing demand or pricing, measure what people *do*, such as signing up or paying, not what they say they would do.

## ⏱️ How long a cycle takes

There is no fixed length. It depends on the project, so agree it before you build:

1. List the phases and features needed for this test.
2. Ask an AI tool for a time estimate for each, and for anything you could cut.
3. Adjust the estimates using your own experience. AI doesn't know your skills, parts or schedule.
4. Agree the phases and a deadline, on your own or as a group.
5. Update the plan as you learn, and write down what changed.

If a phase runs well past its estimate, stop and decide whether to cut it down, continue or drop it.

## 📋 Spec-driven: one PRD for people and AI

**What it is:** a way of working where you write down what to build first (the spec), then people and AI build from it and check against it.

**Where it came from:** the idea is older than AI coding. The name was used in a [2004 research paper](https://doi.org/10.1007/978-3-540-24853-8_12), and it became popular in 2025 with AI tools such as Amazon's Kiro and GitHub's [Spec Kit](https://github.com/github/spec-kit).

**What it's good for:** building with AI, which fills any gap in your instructions with a guess. It also helps teams, builds with several parts, and work that will change later. It is less useful for quick solo tests.

**How you do it: with a PRD.** Spec-driven is the way of working, and the **PRD** (product requirements document) is where you write the spec:

1. **Start it in Define:** the problem, the goal, the pass threshold and what is out of scope.
2. **Finish it before you build:** list the parts, who owns each one, and how you will know it is done.
3. **Build one part at a time.** Give the AI the whole PRD, and ask it what is unclear before it builds.
4. **Check each part** against the PRD, then test the whole prototype against the threshold.
5. **When something changes, change the PRD first,** then the build.

**In a team, always keep one central PRD:**

- 🏷️ **Label each part with its owner.** AI can then tell whose part is whose and still see the whole project.
- 📊 **Track progress inside it.** Each owner updates their part's status, next step and blockers in the PRD's [progress tracker](docs/spec-driven-workflow.md#-progress-tracker), so everyone, including AI, can see where things stand.

Keep it light: a quick solo test may only need your cycle notes. More detail, including its history and limits: [spec-driven workflow](docs/spec-driven-workflow.md) and the [PRD template](templates/prd.md).

## 🤝 Stakeholders and the full lifecycle

Speed shouldn't mean forgetting people or what happens next.

| | What to do |
|---|---|
| 👥 **Team** | Hold short, regular check-ins to stay on track, starting from the PRD's progress tracker |
| 🎤 **Stakeholders and customers** | Show them something real at each checkpoint, or on the deadline |
| 🔧 **Upkeep** | Plan for changing requirements, security, updates and ownership |
| 💼 **Business** | Explore who else could benefit, and pricing |

More detail: [check-ins and showcases](docs/check-ins-and-showcases.md) and [after the prototype](docs/after-the-prototype.md).

## 🤖 Prototyping with AI and 3D printing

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

- **Fix the cause, not the symptom.** If the problem would come back, keep asking why.
- **Spec before build.** Write down what you are building, and keep it true as things change.
- **Tedium or judgment?** Remove tedium. Support human judgment, don't remove it.
- **Cheap to build is not cheap to be wrong.** Testing on real people and shipping faults still cost something.
- **Stopping is a result.** A cycle that disproves its hypothesis has worked.

## 🚫 When not to use it

- A failed test could hurt someone, or is hard to reverse.
- Human contact is the point, as in care, teaching or counselling.
- You can't test the idea at a small scale.
- A good solution already exists. Use it.
- The idea is already proven and needs delivery. Use Agile or similar.

## 🧭 How it differs from other frameworks

| Framework | Shape | When you build | How you judge success | Best for |
|---|---|---|---|---|
| **Zero-Drag** | Research → Define → Build → Check → Decide → Expand | Early, after finding the likely root cause and sketching up to three solution shapes | Does it work, and does it reduce human effort and error? | Proving a new idea with a prototype, up to TRL 4 |
| **Design Thinking** | Empathize → Define → Ideate → Prototype → Test | After exploring many ideas | User feedback on prototypes | Problems that are unclear or centred on people's needs |
| **Double Diamond** | Discover → Define → Develop → Deliver | In the second diamond, once the problem is defined | Set by each project | Exploring the problem widely, then the solution |
| **Lean Startup** | Build → Measure → Learn | Early, as a minimum viable product | Chosen for each business assumption | Testing a business model |
| **Opportunity Solution Tree** | Outcome → Opportunities → Solutions → Tests | When testing assumptions behind a solution | Progress on a chosen outcome | Choosing between many opportunities |
| **Agile** | Short, repeated delivery cycles | Continuously | Working product and user feedback | Delivering and improving a product |

**The main difference:** Design Thinking and Double Diamond explore widely before narrowing down. Zero-Drag looks for the root cause, then lets a cheap build do more of the learning. The trade-off is that you can build the wrong thing quickly, which is why the threshold is set first and stopping counts as a result.

**Zero-Drag or Lean Startup?** Zero-Drag asks "can this idea work, and does it help?" Lean Startup asks "is there a business in it?" Zero-Drag can start exploring the business side, but if the whole business model is uncertain, use Lean Startup.

These are simplified summaries, and teams adapt all of them. See [COMPARISON.md](COMPARISON.md) for what Zero-Drag borrows from each.

## 🚧 Status

Early version, with one example so far: 🥗 [BudiHub](examples/001-budihub.md), a food waste app that was 1st runner-up for Best Innovation at SG Eco Loop 2.0 (2026). See [`examples/`](examples/). If you run a cycle, including one that fails, please open an issue or pull request.

The website's docs pages are made from this README and the guides in `docs/`. After editing either, or any style or script file, run `pip install markdown` once, then `python tools/build_docs.py`.

## 📄 License

[CC BY 4.0](LICENSE). Use it, adapt it and share it. Please credit "Zero-Drag", link to [this repo](https://github.com/Jailhouse8317/zero-drag-framework) and the licence, and say if you made changes.
