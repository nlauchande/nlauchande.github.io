---
theme: agentic
description: "Agent Last: an agent is the last thing you reach for. A four-rung ladder (conversation, project, skill, agent) and four questions that decide when work has earned the next rung."
---
# Agent Last: climb the ladder before you build an agent

Not So Hot Take: a lot of the agents being built right now should have stayed a skill (some of them even a chat 😅).

The rule I keep coming back to is pretty simple: **an agent is the last thing you reach for.** Agent Last, if you like.

I posted the short version on LinkedIn. This is the longer one: the ladder, the four questions that move work up it, and the part almost nobody talks about, which is moving an agent back down.

## Why "last"

A quick definition first, because the word "agent" now covers everything from a chat window to a fully autonomous system. Here an **agent** means software that runs a task on its own, decides its next step, and acts without a person pressing the button each time.

That autonomy is exactly what makes agents useful, and exactly what makes them expensive. Expensive to build, but more importantly expensive to trust: an agent needs permissions, a budget, evals, monitoring, and somebody who owns what it does. Most of the work I see people automating doesn't need any of that yet. It needs the steps written down.

Think of hiring. You don't hire a full-time employee for a task you've done once. You figure it out yourself, then you write a checklist, then maybe you hand the checklist to a contractor, and only when the work is steady and well understood do you create a role for it. Nobody calls that slow. They call it sensible.

## The four rungs: conversation, project, skill, agent

Work climbs four rungs, and has to earn each one:

1. **Conversation: explore.** One-off questions and drafts. No setup. This is where you find out whether you even understood the task.
2. **Project: anchor the context.** Once you keep re-explaining the same background, put the instructions, files and decisions somewhere they persist.
3. **Skill: write the procedure down.** Once you can write the steps down, turn them into a skill. A person starts it and reviews the result. **Most work should stop here.**
4. **Agent: it runs without you.** Only when it can safely run without you. Earned, not started, and it can be taken back.

Most of the value sits in the boring middle, where the steps are written down and a human still presses the button.

![Agent Last: the ladder from conversation to agent, with the four questions and the way back down](/images/posts/agent-last/ladder.png)

It's no accident that the big vendors converged on the same layers: in both the Claude and the Copilot families there's a chat, a place for persistent context and instructions, and an agent that runs on its own. The products agree on the rungs. What's missing is the discipline of climbing them in order.

## Four questions to climb a rung

Each step up has one question. If the answer is no, stay where you are.

1. **Again?** Will you do this again? If not, a conversation is enough.
2. **Same?** Does it need the same background each time? If yes, it earns a project.
3. **Steps?** Can you write the steps down? If yes, it earns a skill.
4. **Alone?** Can it safely run without you? Only then does it earn an agent.

Underneath the ladder there are really two dials. **Context:** how much the work needs to know. **Autonomy:** how much you trust it to act alone. The first three rungs mostly turn the context dial. Only the last one turns autonomy, and that's the dial that needs governance.

## An agent earns autonomy in levels, and can lose it

Even inside the top rung, autonomy is earned in levels:

- **Level 1, draft:** the agent prepares, a person approves every action.
- **Level 2, act and report:** the agent acts within its rules and reports what it did.
- **Level 3, autonomous with audits:** the agent acts, and people audit a sample after the fact.

And the ladder goes both ways. This is the part I find missing in almost every "levels of agent autonomy" framework I've read:

- **Heavy correction → down a level.** If people keep fixing its output, it hasn't earned its level.
- **The inputs change → back to a skill.** If the world it was built for has moved, a human should be pressing the button again until it's re-earned.
- **Unused for three months → retire it.** A zombie agent with live credentials is a liability, not an asset.

Nobody talks about firing an agent, but in a regulated business that's where the risk sits. An agent that nobody owns, that nobody has looked at in months, still holding permissions to act... that's the one that ends up in the incident report.

I've been writing this down as a spec and a skill that walks a piece of work through the ladder (assess, verify, then decide whether to agentify) for my own use. It's early, and the questions it asks are exactly the four above.

If you had to move one of your agents back down a rung, which one would it be? I'd like to hear about it on [LinkedIn](https://www.linkedin.com/in/natu-lauchande-0955714/).
