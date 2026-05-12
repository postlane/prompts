# Update — April 2026

The config split shipped in v1.2. `config.json` now holds shared fields — voice guide, language, base URL, topics — and `config.local.json` holds per-user fields: scheduler provider and API key hint. The CLI writes both files on `init` and adds `config.local.json` to `.gitignore` automatically. A team member who clones the repo and runs `postlane init` gets their own local config without overwriting the shared one.

The whitelist validation on `config.local.json` is strict: only `profile_id`, `scheduler.provider`, and `scheduler.api_key_hint` are permitted. Any other field returns an error that names the offending key. This surfaces misconfiguration immediately rather than silently ignoring unexpected fields.

`postlane doctor` now warns if `config.json` is in `.gitignore` (the v1 install pattern) and suggests the migration to `config.local.json`.
