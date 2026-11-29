# Sanity drafts

Content prepared for review as a Sanity import file. Nothing in this folder is in Sanity until someone imports it, and importing it creates **drafts only**: every document `_id` starts with `drafts.`, so no page goes live until someone presses Publish in the Studio.

## kepler-tutorials.ndjson

Five `referencePage` documents in the `learn` category, one per Kepler tutorial video:

| Draft id | Page once published | Video |
|---|---|---|
| `drafts.learn-kepler-topology` | /learn/kepler-topology | Kepler Tutorial 01: Topology |
| `drafts.learn-kepler-war-rooms` | /learn/kepler-war-rooms | Kepler Tutorial 02: War Rooms |
| `drafts.learn-kepler-automations` | /learn/kepler-automations | Kepler Tutorial 03: Automations |
| `drafts.learn-kepler-feed-remote-machines` | /learn/kepler-feed-remote-machines | Kepler Tutorial 04: Feed and Remote Machines |
| `drafts.learn-kepler-customize` | /learn/kepler-customize | Kepler Tutorial 05: Customize |

Each one has the video as `heroVideo`, the video's thumbnail as `heroImage`, an article of about 650 to 750 words as Portable Text in `body`, links to the other four in `relatedPages`, and `seoTitle` and `seoDescription`. `publishedAt` is Tue 1 Dec 2026 10:00 IST, when the videos go public.

The thumbnails are in `images/`. The page shows the video only on top of a cover image (the play button sits on `heroImage`), so each draft carries its thumbnail. The import uploads the five images to the dataset's asset library.

## Import

Publish the pages on or after **Tue 1 Dec 2026, 10:00 IST**, when the videos go public. Before that the embedded videos do not play for visitors.

1. Log in with an account that can write to the project: `npx sanity login`.
2. From the repo root, run:

   ```bash
   NEXT_PUBLIC_SANITY_PROJECT_ID=jstwkd69 NEXT_PUBLIC_SANITY_DATASET=production \
     npx sanity dataset import sanity/drafts/kepler-tutorials.ndjson production --missing
   ```

   `sanity.cli.ts` reads the project and dataset from those two variables. Both values are public. `--missing` skips any document whose id already exists, so running it again never overwrites a draft someone has edited. Do not use `--replace`.

3. Open the Studio at `/studio`, find the five drafts in the **Page** list, read them, and press **Publish** on each one when it is time.

What the import writes: five draft documents and five image assets. It publishes nothing, and it changes no existing document.
