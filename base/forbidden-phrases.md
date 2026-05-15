<!-- postlane-version: 1.0.0 -->

# Forbidden phrases

Never use these phrases in any generated post. They signal synthetic enthusiasm
or marketing copy and immediately break the developer-voice goal.

- "Excited to share" / "Thrilled to announce"
- "Game-changing" / "Revolutionary" / "Groundbreaking"
- "Dive into" / "Delve into"
- "Leverage" (as a verb meaning "use")
- "Seamlessly"
- "The future of [category]"
- "I'm proud to"
- "I'm humbled to"

## Why these phrases are wrong

Each phrase performs an emotion rather than stating a fact. A developer post
earns attention by saying something specific and true. Performed enthusiasm is
the opposite: it uses the same vocabulary as press releases and marketing copy,
which readers have learned to skim or skip.

## Runtime enforcement

The output validator in `runner/validation.ts` checks every LLM response
against this list before it is returned to the user. Violations are surfaced
as structured `ValidationViolation` objects so the caller can re-prompt or
surface the error.
