---
theme: agentic
description: "What survives when you swap an agent's runtime: a portable definition, ports that enforce the rules, evals the agent can't edit, and a memory that keeps decisions and evidence."
---
# Anatomy of a runtime-agnostic agent

I wonder if it's just me, but every agent framework I try seems to want to own the whole agent: the prompt, the tools, the memory, the logs. Moving to the next shiny runtime means starting again 😅

Over the last few weeks I've been hacking a small library for my own agents, and one question kept coming back: if I swap the runtime tomorrow, what survives?

This article puts together the short series I posted on LinkedIn about it, with the four sketches, plus the details that don't fit in a post. The library is private, so this is the shape of it, not a tour of the code.

## Only the adapter changes when the runtime changes

A quick definition first. The **runtime** is the thing that runs the agent's loop: plain Python, an agent framework, or a managed cloud service. **Runtime-agnostic** means the agent itself doesn't change when the runtime does.

Think of a good chef moving to a new restaurant. The kitchen changes (new stove, new layout, a fridge that opens the wrong way), but the chef brings the same recipes, the same hygiene rules and the same notebook of what the regulars like. Nobody retrains the chef because the oven brand changed.

![Anatomy of a runtime-agnostic agent: agent definition, runtime adapter, two ports, brain and observability](/images/posts/runtime-agnostic-agent/architecture.png)

That's roughly the shape I ended up with, and it's an old pattern: ports and adapters (Alistair Cockburn's hexagonal architecture, where the core never talks to the outside world directly). The parts:

1. **An agent definition.** The recipes and the house rules. A public card (what the agent does), its security and governance policies, a prompt, its skills and its evals. The same definition on every runtime.
2. **A runtime adapter, one per runtime.** The only part that learns the new kitchen. It maps the agent onto that runtime's API, starts every run and stamps it with an id. It is small on purpose.
3. **Two ports.** Every model call goes through one, every tool call through the other, and this is where the policies are checked, every time (not left to the model's good manners).
4. **Observability.** It cuts across everything, so it sits outside the agent's box: every run leaves a trace, a cost and an outcome in the same shape whatever the runtime.

Around them sit an inbox and an outbox. Events land in the inbox (a schedule, a message, an approval, another agent's reply) and one message starts a run. The outbox holds what comes out: a recommendation, or a receipt for what was done.

One rule about the environment (the old agent-theory word for everything outside the agent: other systems, other agents, payments, deploys). An action reaches it in only two ways: straight through the tool port, where the policies allow it, or through the agent's human counterpart, who gets a recommendation and does it themselves.

The example agent is boring on purpose: it reads a bank statement export, finds money leaks and drafts a note. It recommends; it never sends anything. It runs on plain Python today; other runtimes are the next step.

## Permissions live in a policy file, not in the prompt

Ever left a house-sitter your keys with nothing but "be sensible" as the instructions? That's roughly how a lot of agents get their permissions today: somewhere in the prompt. And a prompt is a request, not a rule.

In my library an agent definition is one folder per agent, with five things in it:

- **the card:** who the agent is and what it offers (the public part)
- **the prompt:** its briefing, the job and the tone
- **skills:** know-how it pulls in when a task needs it (instructions plus the scripts that go with them)
- **evals:** the cases it has to keep passing
- **the security and governance policies:** what it may actually do (private)

In house-sitter terms: the card is the introduction, the prompt is the briefing at the door, skills are the manuals in the kitchen drawer, evals are you checking the plants when you get back... and the policies are the note on the fridge.

![The five parts of an agent definition](/images/posts/runtime-agnostic-agent/configuration.png)

The policies are one small private file per agent, same shape every time, with three things in it:

1. **Tool rules:** allow, approve or deny, per tool. A tool that no rule names is denied. In the money-leak agent, reading the statement is allowed, drafting a note needs approval, and anything that looks like `send_*`, `email_*` or `http_*` is denied outright.
2. **Autonomy, per kind of action:** shadow (only record), recommend (write it down and wait for a person) or act. Today everything in that agent is on recommend.
3. **Budget:** per run and per month. Over the limit, the run stops.

The default I like most: no policies at all means no tools and no model.

It's maker-checker from banking, really. The rules sit outside whoever does the work, in a place a reviewer can read, and they're checked at the two ports on every call. Because every agent has the same shape of file, you can review it like a firewall rule.

## Evals are pinned so the agent can't edit them

Remember the classmate who somehow got hold of the answer sheet? With coding agents that classmate is very real, and they don't even mean to cheat. They just "fix" the test until it passes.

An **eval** is a test of the agent's behaviour: fixed cases with known answers. For the money-leak agent that's 29 cases on fake statements, from empty files and odd layouts to a statement in USD and a prompt-injection line hidden in a transaction.

Two things make them worth having.

**False alarms on purpose.** Rent that went up, groceries, a daily coffee, a reversed charge. Without them an agent that flags everything looks great. There's also a plain no-agent script as a baseline, and one case holds the agent to it. If a for-loop beats your agent, you want to know.

**Pinned evals.** Every eval file is hashed into a manifest. The gate checks the hashes before any test runs, and if a file changed, was added or was removed, the gate stops. Only I re-pin. The coding assistant isn't allowed to edit the evals folder or the pinning tool, so it can't re-pin its way to green.

![My whiteboard sketch of the eval pin](/images/posts/runtime-agnostic-agent/eval-pin.png)

IMHO an eval the agent can edit isn't an eval, it's a suggestion. The agent can propose a new case; a person decides.

## Memory stores decisions and evidence, not chat history

"The agent remembers" is one of those phrases that makes me a bit nervous. Remembers what, and who said it was true?

Think of a doctor's chart versus hallway gossip. The chart says what was prescribed, who signed it and what happened next. Gossip is whatever people recall, retold a few times. A lot of agent memory today is closer to gossip: old chat turns, summarised and fed back in, until nobody can tell a fact from a guess.

In my agent the memory (the brain) lives inside the agent but outside the runtime, so it survives a runtime swap. It is one small database with three things in it:

1. **Recommendations,** each with a status: waiting, approved, rejected or expired.
2. **Receipts:** what was actually done, linked to the recommendation that allowed it.
3. **Run records:** one per run, with cost, outcome and trace.

![The brain: recommendations, receipts and run records](/images/posts/runtime-agnostic-agent/memory.png)

My favourite detail: an approval doesn't just "continue". It starts a fresh run that checks the recommendation hasn't expired and the input hasn't changed. If your bank statement changed overnight, yesterday's yes doesn't count.

This is where the feedback loops close. Within a run, the check step looks at what the last action did and goes round again. Across runs, observability and the outbox feed the brain, and the next run reads it when it thinks. From people and the environment, an approval or a correction comes back as a new event in the inbox. And from its own effects, observability raises alerts as events (a cost spike, an error rate), so the agent wakes up to look at what it caused. Only alerts and thresholds, not every trace, or the agent ends up reacting to itself.

Next on my list (a plan, not a promise): a weekly retro where the agent reads its own run records and suggests changes to a person. Suggests, never edits itself or its evals.

## The runtime is the most replaceable part

Put together: the runtime is the most replaceable part of the stack. The definition, the rules, the evals and the memory are what should outlive it. Think shipping container: the crane changes from port to port, the box doesn't.

And the common thread across all four parts is the same one I keep coming back to in regulated work: the thing that does the work isn't the thing that checks it. Policies outside the prompt, evals outside the agent's reach, memory that holds decisions and evidence instead of vibes.

If you swapped your agent runtime tomorrow, what would you have to rewrite? I'd genuinely like to compare notes, so find me on [LinkedIn](https://www.linkedin.com/in/natu-lauchande-0955714/).
