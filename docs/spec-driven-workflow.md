# 📋 Spec-driven workflow

[← Back to the README](../README.md)

AI builds quickly, but it fills any gap in your instructions with a guess. In a spec-driven workflow you write down what to build first, then people and AI both build from that same document.

The document is a **PRD** (product requirements document). In Zero-Drag it is short, often one page, and it changes as you learn. Copy [`templates/prd.md`](../templates/prd.md) to start one.

## 🧩 Two documents, two jobs

| | 💨 Cycle notes | 📋 PRD |
|---|---|---|
| **Answers** | Is this idea worth it? | What exactly are we building? |
| **Holds** | Root cause, hypothesis, baseline, results, decision | Goal, scope, parts, owners, what "done" means |
| **Lasts** | One cycle | As long as the prototype does |
| **Template** | [`cycle.md`](../templates/cycle.md) | [`prd.md`](../templates/prd.md) |

Link them to each other. Copy only the goal and the pass threshold across, so the PRD can be read on its own.

## 🔁 How it fits the loop

| Step | What happens to the PRD |
|---|---|
| 🎯 **Define** | Start it: the problem, the goal, the pass threshold and what is out of scope |
| 🔨 **Build** | Choose a solution shape, then finish the parts and what "done" means for each. Build from it, one part at a time |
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

Keep **one** PRD that everyone works from, and label each part with its owner.

- **People** can see who to ask, and where their part meets someone else's.
- **AI** can tell whose part is whose while still seeing the whole project. "I own part 2. Which other parts does this change affect?"
- **Edit your own part.** If a change affects another part, agree it with that owner first.
- **Shared sections,** such as the goal and scope, change only when the team agrees.
- **Go through PRD changes** at each [team check-in](check-ins-and-showcases.md#-team-check-ins).

Keep it somewhere with version history, such as a Git repo or a shared document, so you can see what changed and undo it.

## ⚖️ Keep it light

- **Match it to the build.** For a quick solo test, the Define and Build sections of your cycle notes may be enough. Write a PRD when there are several parts, several people, or AI is doing much of the building.
- **Write what and why.** Say how only when it matters.
- **Leave unknowns as open questions.** Don't invent requirements to fill a section.
- **The PRD can change. The threshold shouldn't.** If the pass threshold has to change, write down why and measure again.
- **Keep secrets out.** No passwords, keys or real personal data. If the PRD is public, label parts with roles instead of names.
