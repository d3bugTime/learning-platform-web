<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Commits

Never create commits, branches, tags, or push — only the user does that. Stage and leave changes ready, or just report them.

## Chat History Archiving

At the end of every session (when the user indicates they are done — e.g. "bye", "done", "wrap up", "end session", "finish" — or as a wrap-up step), archive the session's Q&A automatically — but only the questions that involved **code fixes or learning about the codebase**. Skip configuration/setup topics and trivial questions (e.g. "should I ignore this?", "what's the short word?", or simple one-off requests); those aren't worth archiving.

When archiving:

1. Write the Q&A into `chat-history/YYYY-MM-DD.md` (append if the file already exists for today; reuse the existing template: a `#` header with the date, then `##` sections per question).
2. Update the `chat-history/README.md` index table: add or update the row for that date with a short topic summary.
3. If the file already exists for today, append to it rather than overwriting.
