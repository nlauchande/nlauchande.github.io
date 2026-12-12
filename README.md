# nlauchande.github.io

Personal site of Natu Lauchande, built with Jekyll and served by GitHub Pages.

## Editing the home page

The home page (`index.html`) is assembled from small data files, so most updates are a few lines of YAML:

| To change | Edit |
|---|---|
| Radar blips and their rings | `_data/radar.yml` |
| Tools | `_data/projects.yml` |
| Articles and papers published elsewhere | `_data/writing.yml` |
| Talks | `_data/talks.yml` |
| Interviews and profiles | `_data/media.yml` |
| Bodies of work and their linked artefacts | `_data/threads.yml` |
| Operating principles | `_data/principles.yml` |

Posts in `_posts/` appear under Writing automatically. Give a post a `theme:` in its front matter
(one of the keys in `_data/themes.yml`) to place it under a filter.

## Live numbers

In the browser, the home page asks the public GitHub, DEV and Zenodo APIs for star counts, recent
pushes, new DEV articles and paper views. Only public repositories are ever returned. If an API is
unreachable the page shows what was built in.

## Running locally

```bash
bundle install
```

```bash
bundle exec jekyll serve
```
