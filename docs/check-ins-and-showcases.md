# 📅 Check-ins and showcases

[← Back to the README](../README.md)

Solo, run one loop at a time. In a team, several people can run loops in parallel. The shared metric makes results comparable, but it does not choose priorities, so keep a short shared list of who is testing what and go through it at each check-in.

| | 👥 Team check-in | 🎤 Stakeholder and customer showcase |
|---|---|---|
| **Who** | People working on the cycles | People who use, pay for, approve or are affected by the fix |
| **When** | On a regular schedule | When a checkpoint is met, or on the agreed deadline, whichever comes first |
| **Purpose** | Stay on track and remove blockers | Show something real, get feedback and agree decisions |

## 👥 Team check-ins

Hold a short, regular check-in while cycles are running, so problems surface before the check date. Weekly for about 15 minutes is a good start. For cycles of only a few days, one midway is enough. If you work solo, do it with your cycle notes.

If the team has a [PRD](spec-driven-workflow.md#-progress-tracker), have everyone update their row in its progress tracker first, and start from there. For each running cycle, ask:

1. 📍 **Progress:** which step is it on, and what changed since last time?
2. 🧱 **Blockers:** what is in the way, and who can help?
3. 🔄 **Changes:** have the requirements, users or risks changed? If so, update the [PRD](spec-driven-workflow.md) first.
4. 🚦 **Next move:** continue, adjust, or stop early?

Leave with one next action and one owner for each cycle.

- **Adjust the plan, not the goalposts.** You can change the build, scope or dates. If the pass/fail threshold has to change, write down why and measure again.
- **Keep meetings from becoming drag.** If there is nothing to decide, send a short written update instead.
- **Keep fixes in view.** Once a month, look at fixes already in use and any upkeep reviews that are due.

## 🎤 Stakeholder and customer showcases

Agree the checkpoints and deadline in step 2, so everyone knows when they will see something. Useful checkpoints are:

- 🔨 **Build ready:** show the working prototype before testing it.
- 📏 **Results in:** show the result against the baseline and threshold, including what didn't work.
- 🚦 **Before rollout:** show the upkeep check and agree who owns the fix.

Small cycles may need only one. At each showcase, show the real thing where you can, ask for feedback, and confirm any decision you need.

- **If the deadline arrives first,** show what you have, say what isn't done, and agree the next step.
- **Don't wait for a checkpoint** if something affects them now, such as a security problem, a missed deadline or a big change in cost or scope.
- **This doesn't replace research or testing.** You still talk to users in step 1 and test with them in step 4.
