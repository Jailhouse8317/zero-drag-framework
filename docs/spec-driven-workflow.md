# 📋 Spec-driven workflow

[← Back to the README](../README.md)

AI builds quickly, but it fills any gap in your instructions with a guess. In a spec-driven workflow you write down what to build first, then people and AI both build from that same document.

The document is a **PRD** (product requirements document). In Zero-Drag it is short, often one page, and it changes as you learn. Copy [`templates/prd.md`](../templates/prd.md) to start one.

## 🧩 Two documents, two jobs

| | 💨 Cycle notes | 📋 PRD |
|---|---|---|
| **Answers** | Is this idea worth it? | What exactly are we building? |
| **Holds** | Root cause, hypothesis, baseline, results, decision | Goal, scope, parts, owners, progress, what "done" means |
| **Lasts** | One cycle | As long as the prototype does |
| **Template** | [`cycle.md`](../templates/cycle.md) | [`prd.md`](../templates/prd.md) |

Link them to each other. Copy only the goal and the pass threshold across, so the PRD can be read on its own.

## 🔁 How it fits the loop

| Step | What happens to the PRD |
|---|---|
| 🎯 **Define** | Start it: the problem, the goal, the pass threshold and what is out of scope |
| 🔨 **Build** | Choose a solution shape, then finish the parts and what "done" means for each. Build from it, one part at a time, and update the progress tracker as you go |
| 📏 **Check** | Check each part against its "done when" line, then test the whole prototype against the threshold |
| 🚦 **Decide** | Persevere: keep it up to date. Pivot: rewrite the parts that changed. Stop: keep it as a record |
| 🌱 **Expand** | Update it for the next cycle instead of starting again |

## 🤖 Building with AI from the PRD

1. **Give it the whole PRD,** not just your part, so it can see how the parts fit together.
2. **Ask for gaps first.** "Read this PRD. What is unclear, missing or contradictory? Don't build yet."
3. **Build one part at a time.** "Build part 2 only. Don't change the other parts. If the PRD doesn't cover something, ask me."
4. **Check the result yourself** against that part's "done when" line. Don't rely on the AI saying it is done.
5. **Change the PRD first, then the build.** If you only fix it in the chat, the next person, or the next chat, won't know.

This works for physical prototypes too. For a 3D-printed part, write down the sizes, the fit, the material and the load it has to take.

## 👥 One central PRD for the team

A PRD matters most in a team. Without one, each person, and each person's AI, works from a different picture of the project. Keep **one** PRD that everyone works from, and label each part with its owner.

- **People** can see who to ask, and where their part meets someone else's.
- **AI** can tell whose part is whose while still seeing the whole project. "I own part 2. Which other parts does this change affect?"
- **Edit your own part.** If a change affects another part, agree it with that owner first.
- **Shared sections,** such as the goal and scope, change only when the team agrees.

Keep it somewhere with version history, such as a Git repo or a shared document, so you can see what changed and undo it.

## 📊 Progress tracker

The PRD has a progress tracker inside it, so the plan and the progress are in one place. It has one row for each part:

| # | Part | Owner | Status | Next step, or what is blocking it | Due | Updated |
|---|---|---|---|---|---|---|
| 1 | Read the emails | Builder A | 🟢 Done | None | 3 Mar | 3 Mar |
| 2 | Fill in the rows | Builder B | 🔵 Building | Add the date column | 6 Mar | 4 Mar |
| 3 | Flag odd orders | Office admin | 🔴 Blocked | Needs part 2 first | 9 Mar | 4 Mar |

*An illustration, not a real project.*

- **Update your own row** when its status changes, and before each check-in.
- **Done means checked.** Mark a part 🟢 Done only when someone has checked it against its "done when" line. Until then it is 🟡 Checking.
- **Say what is blocking it.** A 🔴 Blocked row should name what it needs, and from whom.
- **Start each [team check-in](check-ins-and-showcases.md#-team-check-ins) from the tracker.** Go through blocked and overdue rows first, then any PRD changes.
- **Let AI read it.** "Read the PRD. What is blocked or overdue, and what should I work on next?" AI can draft an update to your row, but check it is true before you save it.

The tracker shows how the **build** is going. Results against the pass threshold still go in the cycle notes, because finishing every part doesn't prove that the idea works.

## ⚖️ Keep it light

- **Match it to the build.** For a quick solo test, the Define and Build sections of your cycle notes may be enough. In a team, always keep a PRD. Working solo, write one when there are several parts or AI is doing much of the building.
- **Write what and why.** Say how only when it matters.
- **Leave unknowns as open questions.** Don't invent requirements to fill a section.
- **The PRD can change. The threshold shouldn't.** If the pass threshold has to change, write down why and measure again.
- **Keep secrets out.** No passwords, keys or real personal data. If the PRD is public, label parts with roles instead of names.
