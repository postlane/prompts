# Update — May 2026

Shipped workspace-level support this week. Postlane can now be pointed at a parent directory containing multiple git repos — it enumerates the child repos on startup, watches all of them, and groups drafts in the dashboard by repo name. The config at the parent level is inherited by all children unless a child has its own `.postlane/config.json`, in which case the child config wins.

The interesting part was making the watcher work correctly. A single `RecommendedWatcher` can call `.watch()` on multiple paths, so one entry in the watcher map covers all child repos rather than spawning a separate watcher per repo. Child repos that are also independently registered in `repos.json` are deduplicated so they don't produce double entries in the queue.

Next: content-type skills — a `/draft-newsletter` command that writes a Markdown file rather than creating social post drafts.
