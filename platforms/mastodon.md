<!-- postlane-version: 1.0.0 -->

# Mastodon Platform Guide

## Character limit

500 characters hard limit. Most Mastodon instances use this default; some
allow more, but write to 500 for maximum compatibility.

**URL counting:** Mastodon counts all URLs as 23 characters regardless of
actual length. A 100-character URL costs 23 characters in the budget.

## Formatting

Basic HTML is supported and rendered: `<b>`, `<i>`, `<a href="...">`.
Line breaks render as line breaks. Do not use markdown — `**bold**` displays
as literal asterisks on Mastodon.

## Tone

The 500-character budget is for going one level deeper technically — not for
being verbose. A post that could be 200 characters and runs to 450 is a 200-character
post padded to 450. Cut it.

Mastodon rewards technical detail and nuance. Use the extra space to explain
the tradeoff that led to the decision, or to add the specific number that makes
the claim concrete. Do not use it to soften tone or add social filler.

Direct. First person. No enthusiasm performance. Consistent with the base voice
guide.

## Content warnings

If the post starts with `CW:` followed by a short label, the Mastodon client
shows a content warning bar — the post body is hidden until the reader expands
it. Use this only when the content genuinely warrants a warning. Do not use it
as a stylistic device or teaser.

Example: `CW: long technical post about database locking`

## Hashtags

One hashtag maximum. Only include if directly relevant. Mastodon search indexes
hashtags, so one well-chosen tag is useful. A string of hashtags looks automated
and is not more discoverable than one.

## What this platform is for

Technical depth. Mastodon is appropriate for posts where you want to explain
*why* a decision was made, not just *what* was shipped. The audience reads
longer posts and appreciates precision. Use the budget.

## What to skip

- Promotional language — worse on Mastodon than anywhere else
- Hashtag spam
- Closing calls to action that duplicate the link
- Content warnings used as clickbait teaser text
