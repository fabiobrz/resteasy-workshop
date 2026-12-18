# RESTEasy Workshop

A hands-on workshop that onboards developers to [RESTEasy](https://resteasy.dev)
through a progressive series of examples.

The site is built with [Roq](https://iamroq.dev), a static site generator powered
by Quarkus — the same stack behind [resteasy.dev](https://resteasy.dev).

> **Status:** look and feel done, workshop content not written yet.

## Getting Started

Install the [Roq CLI](https://iamroq.dev/docs/getting-started/) (installs [JBang](https://www.jbang.dev/download) if needed):
```bash
curl -Ls https://sh.jbang.dev | bash -s - app install --fresh --force roq@quarkiverse/quarkus-roq
```

Then:
```bash
# Start dev mode with live-reload
roq start

# Build the static site
roq generate

# Preview the generated site
roq serve
```

Dev mode runs on http://localhost:8080 (use `-p` to change the port).

## Project Structure

```
content/           Pages (workshop/ holds the workshop steps)
templates/
  layouts/         Page layouts (default, page)
  partials/        head, nav and footer, modelled on resteasy.dev
data/menu.yml      Navigation, used by both the navbar and the footer
public/            Static assets served as-is (css/, js/, images/)
web/app/           JS bundled by Quarkus Web Bundler (highlight.js)
config/
  application.properties
```

## Useful Commands

```bash
roq add plugin:tagging     # Add a plugin
roq update                 # Update to latest Roq version
```

## AI Coding Assistants

Give your AI assistant full context about Roq by pointing it to https://iamroq.dev/llms.txt.

For detailed skill files, run:
```bash
mvn dependency:list -DincludeGroupIds=io.quarkiverse.roq -DoutputAbsoluteArtifactFilename=true
```
Then extract skills from the `*-deployment` JARs listed in the output:
```bash
unzip -p PATH_TO_JAR META-INF/quarkus-skill.md > .claude/skills/SKILL_NAME.md
```

## Deployment

`.github/workflows/deploy.yml` builds the site and publishes it to GitHub Pages
on every push to `main`, on a daily schedule (so date-scheduled content gets
published), and on manual dispatch.

Before the first run, enable Pages on the repository under
**Settings → Pages → Source → GitHub Actions**. The build resolves the published
URL through the GitHub API and fails with an explicit error if Pages is off.

## Version constraints

`quarkus.platform.version` is pinned to **3.40.1.2**, the Quarkus version Roq
2.2.1 is built against. Roq does not yet work on Quarkus 4.0.x — the Web Bundler
that Roq depends on fails to load there. Since `roq create`
defaults to the latest platform, regenerating this project will reintroduce the
problem and need the pin applied again.

## Credits and licensing

The look and feel is derived from [resteasy.dev](https://github.com/resteasy/resteasy.dev),
which is licensed under the [Apache License 2.0](https://www.apache.org/licenses/LICENSE-2.0).
Adapted from it, with changes:

- `public/css/bootstrap-theme.css`: colour palette, navbar, footer, tables and dark mode.
  Rules for pages this site does not have were left out.
- `public/js/site.js`: the light/dark theme switcher.
- `templates/partials/{head,nav,footer}.html` and `web/app/main.js`: same structure
  (Bootstrap 5, Font Awesome, highlight.js with the `agate` theme).

Bootstrap, Font Awesome and highlight.js keep their own licenses (MIT, CC BY 4.0 / SIL OFL / MIT, BSD-3-Clause).

The RESTEasy logo and banner are **not** used: RESTEasy is a Commonhaus project and the name and
artwork may be trademarked. The header uses a text wordmark, and the favicons in `public/images/`
are original to this repository.

## Learn More

- [Roq Documentation](https://iamroq.dev/docs/)
- [Qute Template Reference](https://quarkus.io/guides/qute-reference)
- [Quarkus](https://quarkus.io/)
