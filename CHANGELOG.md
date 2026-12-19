# Changelog

What changed and when, newest first. This project does not have numbered releases, so the entries are grouped by month.

## 2026-12

- Baking fewer banana loaves was shown as saving £190 a week. It saves 40 loaves at £1.42 each, which is £57, out of £62 wasted now.
- The cookie upsell was shown as worth £430 a week. Its own method gives 49 more cookies at £3.80, which is £186, and that is now the figure everywhere.
- On the temperature chart, the last label was cut off and the axis title ran into the numbers above it.
- A link straight to a tab, such as `?tab=dashboard`, drew the page wrongly first, threw it away and drew it again.
- Pressing the button twelve times on one Monday filled Ryo's memory with that one week and pushed out the earlier ones.
- If the model gave its confidence as 86 instead of 0.86, the screen would have said 8600%.
- In hot weather, suggested orders for hot lattes and pastries were raised by 22% as if they were iced drinks. Hot drinks now go down, and food stays the same.
- The average line on the revenue chart was drawn above the real average of the days shown.
- The revenue chart put Monday's takings on a Saturday and stopped nine days short of this week.
- The dashboard said 1,240 units while the table under it added up to 1,496. The two now agree, and a first set of tests (`npm test`) checks it.
- Next.js updated to 16.5.0, the Anthropic SDK to 0.137, and other packages within their current ranges.

## 2026-11

- Next.js updated to 16.4.6. Lint-tool advisories cleared with a pinned `minimatch`.

## 2026-10

- Fixed a critical Next.js image-generation vulnerability (16.3.5 to 16.3.8), with two Linux-only lockfile entries added by hand so the CI install works.
- `sharp`, `source-map-js`, `zod` and `puppeteer-core` updated to patched versions.
- Declared the Node version the tests run on. Added `.env.example`; the Anthropic API key is optional.

## 2026-09

- Lint errors fixed and lint added to the build gate. Type-checking runs on its own without a build first.
- The lockfile now works on every platform, and CI installs from it exactly.

## 2026-08

- First version: an AI cafe operator built for a hackathon, with a real multi-agent pipeline, a dashboard, agent screenshots and tab links that can be shared by URL.
