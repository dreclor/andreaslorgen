# andreaslorgen.com

Personal site: a 2006-style profile page with essays at its center. Next.js (App Router), statically generated, deployed on Vercel.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build
npm run lint
```

## Publishing an essay

Add `essays/<slug>.md`; it shows up on the homepage and at `/<slug>`.

```markdown
---
title: My essay
date: 2026-12-21
thanks: "Name and Name"   # optional: "Thanks to … for reading drafts of this."
draft: true               # optional: hides it
---

Text in Markdown. Footnotes work: like this.[^1]

[^1]: The footnote.
```

## Locked (password-protected) essays

This repo is public, so a locked essay's text never goes into it. The Markdown lives outside
the repo in a private folder (default `~/andreaslorgen-private`), and only an encrypted copy is
committed.

1. Put the essay in the private folder with `locked: true` (and optionally `slug:`) in its frontmatter.
2. Put the password in `.essay-password` in that folder (one line; never commit it).
3. Run `npm run lock`. It renders each locked essay and writes `locked/<slug>.json`
   (AES-256-GCM, key from PBKDF2-SHA256 with a random salt and IV). It also deletes
   JSON for essays that are no longer locked.
4. Commit `locked/<slug>.json` and deploy.

`/<slug>` then shows a password box and decrypts in the browser. Locked essays aren't listed on
the homepage and are marked `noindex`. Readers stay unlocked for the rest of their browser
session. To change the password, edit `.essay-password` and run `npm run lock` again.

Options: `ESSAYS_PRIVATE_DIR=/path/to/folder` and `ESSAY_PASSWORD_FILE=/path/to/file`.

### Unlocking (making it public)

1. Move the `.md` from the private folder into `essays/` and remove `locked: true`.
2. Delete `locked/<slug>.json` (or run `npm run lock`, which removes it).
3. Commit and deploy.

`archive/` holds the previous version of the site, for reference.
