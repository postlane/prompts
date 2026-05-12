# Why the Postlane watcher uses one FSEvents handle for all repos

When I added workspace support — the ability to point Postlane at a parent directory containing multiple git repos — I needed to decide how to watch file changes across all child repos simultaneously.

The naive approach: one `RecommendedWatcher` per child repo. Create a new one on startup for each child, store them all in the watcher map, clean them up on shutdown. This works, but FSEvents on macOS has a per-process handle limit. With a large workspace (20+ repos), you'd hit it.

The alternative that's actually simpler: a single `RecommendedWatcher` can call `.watch()` on multiple paths. You call it once for each `.postlane/posts/` directory you want to monitor, and all events flow through the same callback. One entry in the watcher map covers the entire workspace. When a child repo's `meta.json` changes, the `repo_path` field in that file tells you which child it belongs to.

```rust
for posts_dir in &posts_dirs {
    watcher.watch(posts_dir, RecursiveMode::Recursive)?;
}
watchers.lock().unwrap_or_else(|e| e.into_inner()).insert(repo_id, watcher);
```

The debounce logic needed one change: the `last_fired` instant is now shared across all child repo events, not per-directory. This means a burst of changes across multiple repos fires one callback, not one per repo. That's the right behaviour for the dashboard refresh case — you want one reload, not N.

One edge case: if a child repo is also independently registered in `repos.json` (someone ran `postlane init` in the child and also registered the parent as a workspace), the watcher would double-count it. The fix is in `drafts_from_workspace`: skip any child repo whose path appears as a top-level entry in `repos.json`. A `HashSet` lookup per child on startup is cheap enough.
