# Splitting config.json to make team repos work

Postlane's `config.json` has always held two different categories of data: settings that belong to the repo (voice guide, language, topics, base URL) and settings that belong to the person running it (scheduler provider, API key, profile). The first category should be committed. The second should not.

In v1 the file held both, which meant teams had two bad options: commit the scheduler API key (bad), or add `config.json` to `.gitignore` (breaks the voice guide for everyone who clones).

The fix in v1.2 is a field split. `config.json` now holds only shared fields. A new `config.local.json` holds per-user fields. The CLI writes both on `init` and adds `config.local.json` to `.gitignore` automatically.

The merge is field-level, not file-level: `read_merged_repo_config` reads both files and merges them at runtime, with `config.local.json` values winning on conflict. A `config.local.json` that only sets `scheduler.provider` does not wipe the voice guide out of `config.json`.

```rust
pub fn read_merged_repo_config(repo_path: &Path) -> Result<RepoConfig, AppError> {
    let shared = read_config_json(repo_path)?;
    let local = read_local_config_json(repo_path).unwrap_or_default();
    Ok(merge_configs(shared, local))
}
```

The whitelist for `config.local.json` is explicit: only `profile_id`, `scheduler.provider`, and `scheduler.api_key_hint` are permitted. Validation runs at parse time and returns an error naming the offending field. This surfaces misconfiguration before any API calls are made.

`postlane doctor` handles the upgrade path: it warns if `config.json` is in `.gitignore` (the v1 pattern) and suggests migrating to `config.local.json`. It also warns if `config.local.json` is tracked by git, with a fix command (`git rm --cached .postlane/config.local.json`).
