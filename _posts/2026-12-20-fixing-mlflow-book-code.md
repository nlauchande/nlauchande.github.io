---
theme: ml
description: "Five years after Machine Learning Engineering with MLflow came out, its code no longer ran. Fixing it with a coding agent took 15 hours, and taught me more about ML platforms than writing the book did."
---
# Fixing my MLflow book, five years later

My book, [Machine Learning Engineering with MLflow](https://github.com/PacktPublishing/Machine-Learning-Engineering-with-MLflow), came out in 2021. By this December a fresh install of its code simply didn't run, and I had been promising myself (and a few readers) for years that I would fix it.

This month I finally did it, with Claude Code doing most of the typing. My own estimate for the job, done by hand, was 9 to 12 engineer-days. It took about 15 hours: 29 commits, 286 pinned dependencies, every notebook run top to bottom.

The numbers made a nice LinkedIn post. The more interesting part is *why* five-year-old ML code breaks, because almost none of it was MLflow's fault.

## Why ML code rots

A quick definition first. **Code rot** (or bit rot) is when code that hasn't changed stops working because everything around it did. Nothing in the repository moves, but the world it depends on keeps moving.

Think of a recipe that says "a cup of flour" and "bake until golden". It works in the author's kitchen. Five years later, in a different kitchen, with a different oven and flour from a different mill, the same recipe gives you something else. The recipe didn't change; the kitchen did.

The book was written against MLflow 1.18 and Python 3.7/3.8, with most dependencies left unpinned. That's the "cup of flour". What broke, in rough order of how often:

- **Unpinned dependencies moved on.** `pip install mlflow` pulled a release the code wasn't written for. `pip install sklearn` stopped installing scikit-learn at all.
- **External data sources changed.** Several chapters downloaded Bitcoin prices from Yahoo Finance. Yahoo changed its API after publication, and every download broke.
- **Libraries removed the APIs I used.** The Ray Serve 1.x API in Chapter 10 is gone, and Ray 1.x can't even be installed on Python 3.10. PyCaret 2 doesn't install on Python 3.10 either.
- **Tooling changed under the code.** Docker retired the standalone `docker-compose` command. A current Miniconda won't create an environment until you accept its terms of service, which `mlflow run` can't do for you.
- **Plain bugs.** A Makefile line starting with a space instead of a tab. A leftover `raise Exception(...)`. A notebook with a syntax error. Five years of readers working around them, quietly.

## The fix: pin dependencies to April 2023 and store the data

The goal was to keep the book's code and commands working *as printed*, not to modernise everything. So instead of jumping to MLflow 2 or 3, the stable branch moves to the last MLflow 1.x release (1.30.1), which keeps the APIs and command-line options the book uses, on Python 3.10, and pins everything around it.

![Fixing the MLflow book: pin as of a date, snapshot the data, check the book's number comes back](/images/posts/mlflow-book-fix/mlflow.png)

The trick I liked most is how the pins were chosen. Each project has a short `requirements.in` (the handful of direct dependencies, edited by hand) and a generated `requirements.txt` lock. The lock is resolved with `uv pip compile --exclude-newer 2023-04-10`, which asks: "what would a resolver have picked shortly after MLflow 1.30.1 came out?" That gives a set of versions that actually lived together, instead of today's versions forced to tolerate an old MLflow.

For the data, the downloads now read stored snapshots. For Chapter 4 the snapshot was built so that running the notebook rewrites the training data with exactly the contents in the repository, and the logistic regression notebook still prints the book's F1 score (0.6634). Reproducing the old number was the real test that the data was right.

Every change is written down in a `CHANGES-FROM-BOOK.md`: file, change, and why, chapter by chapter, plus what was actually run to check it.

## The agent was good at fixing, not at knowing when it was wrong

The agent was very good at the grinding part: reading an error, finding the release that introduced it, pinning, re-running. It's exactly the kind of work that turns 9 to 12 days into 15 hours.

It was not good at knowing when it was wrong. My favourite detail: a second agent session, reviewing the first one's work, caught a lock file the first had got wrong. Maker-checker again, even for dependency pins.

The bug I'd never have guessed: MLflow reuses one conda environment for every project whose `conda.yaml` has the same contents, and it doesn't look at `requirements.txt`. Chapters 7, 8 and 9 had identical `conda.yaml` files, so the Chapter 8 project ran in the environment built for Chapter 7 and failed with `No module named 'xgboost'`. The fix was one line per file (a different environment name). Finding it was the hard part.

And the honest limits: everything was checked on Linux (amd64) only. Anything that needs a Databricks workspace or an AWS account wasn't run, and macOS, Windows and ARM weren't tested. Those are written down too, because "it works" without "where I checked it" isn't worth much.

## Five lessons for ML platforms

1. **An experiment you can't re-run isn't an experiment.** The book argues that you should record every run in MLflow. Five years later, the runs were recorded fine; it was the *environment* that couldn't be recreated. Tracking is half the job. Pinning is the other half.
2. **Pin by date, not just by version.** Resolving "as of" a date gives you a set of versions that were tested together by the world at the time.
3. **Snapshot your external data.** Any notebook that downloads from an API has an expiry date. Store the data the result depends on, and check that the old number comes back.
4. **Write down where you checked it.** A "Checked on this branch" paragraph per chapter turned out to be more useful to readers than any of the fixes.
5. **Agents make maintenance cheap enough to actually do.** This fix sat on my list for five years because 9 to 12 days was never going to happen. At 15 hours, it did. I suspect a lot of neglected open source is in the same position.

If you're a reader of the book, the stable branch is on [GitHub](https://github.com/PacktPublishing/Machine-Learning-Engineering-with-MLflow), and I'd love to hear which chapter you got stuck on. And for everybody else: what's the oldest ML project you could still re-run today, from a fresh clone? Tell me on [LinkedIn](https://www.linkedin.com/in/natu-lauchande-0955714/).
