---
theme: ml
description: "Back on Numerai after years away, with a baseline model built by an agent. What it scored, why a live tournament is the verifier an agent can't game, and the AutoResearch loop I want to build next."
---
# Numerai after years away: an agent built my baseline

After years away from ML competitions, I'm back on [Numerai](https://numer.ai)... and this time I didn't build the model myself.

An agent in Claude Code built my baseline. I'm the one who pressed submit, by hand, at least for now.

*Disclosure first: I hold NMR, Numerai's token. Read this as engineering notes, not as advice of any kind, and nothing here is a claim about returns.*

## What Numerai is, and why I came back

A quick definition. **Numerai** is a data science tournament that feeds a hedge fund. You get anonymised, obfuscated market data, you send predictions every round, and the real market scores them weeks later. You never see what the features mean, so there's no domain shortcut: it's modelling, validation and discipline.

I used to do ML competitions to keep my modelling sharp. What pulled me back this time is the verifier. An agent can p-hack a backtest at machine speed: try a thousand ideas, keep the one that looks best on the data it already saw. But live scores a few weeks later are a judge that nobody gets to argue with, not me and not the agent.

That makes Numerai a rare thing: a lab where you can test agentic data science against reality instead of against a benchmark the agent can overfit.

## What the agent built

The baseline is an ensemble of 10 LightGBM models (a popular gradient-boosting library), blended into one prediction.

Before submitting, I checked it on 387 dates that the model never saw in training, against Numerai's own benchmark model:

| | My agent-built model | Numerai benchmark |
|---|---|---|
| Correlation with the target | 0.0408 | 0.0418 |
| Consistency of that score (Sharpe) | 1.99 | 1.96 |

So: a tiny bit more consistent, a tiny bit weaker. It matched the benchmark; it didn't beat it. Honestly, that's what a good baseline should look like. A first agent-built model that "crushed" the benchmark on validation would have worried me much more than one that matched it.

These are out-of-sample validation numbers, not live results.

## Since I pressed submit

[NATU: what happened in the live rounds since 12 Dec: how many rounds, anything that surprised you. No returns or payouts.]

## Next: an AutoResearch loop with a human on the stake

The baseline exists to be beaten, and the plan (a plan, not a promise) is an AutoResearch loop:

![The AutoResearch loop: researcher agent, critic agent, a human on the stake, live rounds as the judge](/images/posts/numerai/numerai.png)

1. **A researcher agent proposes a change:** a feature idea, a new target, a different blend.
2. **A critic agent tries to kill it:** leakage checks, era-wise validation, a holdout the researcher never sees.
3. **I decide what touches the stake.** An agent that can upload predictions and change a stake has money authority, and money authority needs a human with a name, a cap, and an audit trail.

This is the same thesis I keep coming back to with coding agents, in quant form. Agents make producing ideas cheap; the checking has to keep up (I call the gap Gate Debt). On Numerai the final gate is reality itself, which is exactly why it's a good place to test the rest of the gates.

Numerai itself is moving the same way: it now describes the tournament as built for AI agents, with open-source skills and an MCP server that lets agents create models, upload predictions and pull diagnostics. Which makes the question of who holds the button more urgent, not less.

How do you check that an AI-built model is really better than the baseline, and not just better at your validation set? Tell me on [LinkedIn](https://www.linkedin.com/in/natu-lauchande-0955714/).
