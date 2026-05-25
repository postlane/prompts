// SPDX-License-Identifier: BUSL-1.1
// Tests for base/system-prompt.md and platforms/{x,bluesky,mastodon}.md
// RED first — these files must not exist before writing the tests.

import { describe, it, expect } from 'vitest';
import { readFileSync, existsSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = resolve(__dirname, '..');

function basePath(name: string): string {
  return resolve(root, 'base', name);
}

function platformPath(name: string): string {
  return resolve(root, 'platforms', name);
}

function readBase(name: string): string {
  return readFileSync(basePath(name), 'utf8');
}

function readPlatform(name: string): string {
  return readFileSync(platformPath(name), 'utf8');
}

function firstLine(content: string): string {
  return content.split('\n')[0] ?? '';
}

const FORBIDDEN_PHRASES = [
  'excited to share',
  'thrilled to announce',
  'game-changing',
  'revolutionary',
  'groundbreaking',
  'dive into',
  'delve into',
  'leverage',
  'seamlessly',
  'the future of',
  "i'm proud to",
];

function assertNoForbiddenPhrases(content: string, fileName: string): void {
  // Strip "never use these phrases" or "forbidden phrases" instruction blocks
  // so listed phrases don't trigger false positives.
  const stripped = content.replace(
    /(?:never use these phrases|forbidden phrases)[^\n]*\n(?:\s*[-*•][^\n]*\n?)*/gi,
    '',
  );
  const lower = stripped.toLowerCase();
  for (const phrase of FORBIDDEN_PHRASES) {
    expect(lower, `${fileName} must not contain "${phrase}"`).not.toContain(phrase);
  }
}

// ---------------------------------------------------------------------------
// base/system-prompt.md (CHECKLIST_6 §6.2.1)
// ---------------------------------------------------------------------------

describe('base/system-prompt.md — existence', () => {
  it('exists at base/system-prompt.md', () => {
    expect(existsSync(basePath('system-prompt.md'))).toBe(true);
  });

  it('first line is the version comment', () => {
    expect(firstLine(readBase('system-prompt.md'))).toBe('<!-- postlane-version: 1.3.0 -->');
  });
});

describe('base/system-prompt.md — fundamental principle', () => {
  it('states that a developer post is not a press release', () => {
    const content = readBase('system-prompt.md').toLowerCase();
    expect(content).toMatch(/press release/);
  });

  it('says what a good post does: states one specific thing', () => {
    const content = readBase('system-prompt.md').toLowerCase();
    expect(content).toMatch(/one specific|specific thing|single/);
  });

  it('says a post must earn attention in the first sentence', () => {
    const content = readBase('system-prompt.md').toLowerCase();
    expect(content).toMatch(/first sentence|opening|earn.*attention|attention.*earn/);
  });
});

describe('base/system-prompt.md — voice', () => {
  it('specifies direct voice', () => {
    const content = readBase('system-prompt.md').toLowerCase();
    expect(content).toMatch(/\bdirect\b/);
  });

  it('specifies first person', () => {
    const content = readBase('system-prompt.md').toLowerCase();
    expect(content).toMatch(/first person/);
  });

  it('explicitly rejects performing enthusiasm', () => {
    const content = readBase('system-prompt.md').toLowerCase();
    expect(content).toMatch(/enthusiasm|performing|not performing/);
  });
});

describe('base/system-prompt.md — forbidden phrases', () => {
  it('lists all seven forbidden phrase categories', () => {
    const content = readBase('system-prompt.md').toLowerCase();
    expect(content).toMatch(/excited to share/);
    expect(content).toMatch(/game.changing/);
    expect(content).toMatch(/dive into/);
    expect(content).toMatch(/seamlessly/);
    expect(content).toMatch(/the future of/);
    expect(content).toMatch(/proud to/);
    expect(content).toMatch(/leverage/);
  });
});

describe('base/system-prompt.md — hashtag rules', () => {
  it('states one hashtag maximum', () => {
    const content = readBase('system-prompt.md').toLowerCase();
    expect(content).toMatch(/one.*hashtag|hashtag.*one|1.*hashtag|hashtag.*max/);
  });
});

describe('base/system-prompt.md — platform character limits', () => {
  it('states the 280-character limit for X', () => {
    expect(readBase('system-prompt.md')).toMatch(/280/);
  });

  it('states the 300-character limit for Bluesky', () => {
    expect(readBase('system-prompt.md')).toMatch(/300/);
  });

  it('states the 500-character limit for Mastodon', () => {
    expect(readBase('system-prompt.md')).toMatch(/500/);
  });
});

describe('base/system-prompt.md — engagement cache', () => {
  it('explains how to use the engagement cache', () => {
    const content = readBase('system-prompt.md').toLowerCase();
    expect(content).toMatch(/engagement/);
  });

  it('instructs not to mention engagement numbers in the post', () => {
    const content = readBase('system-prompt.md').toLowerCase();
    expect(content).toMatch(/do not mention|not mention|don.t mention/);
  });
});

describe('base/system-prompt.md — no forbidden phrases in body', () => {
  it('does not itself contain any of the seven forbidden phrases', () => {
    assertNoForbiddenPhrases(readBase('system-prompt.md'), 'system-prompt.md');
  });
});

// ---------------------------------------------------------------------------
// platforms/x.md (CHECKLIST_6 §6.3.1)
// ---------------------------------------------------------------------------

describe('platforms/x.md — existence and structure', () => {
  it('exists at platforms/x.md', () => {
    expect(existsSync(platformPath('x.md'))).toBe(true);
  });

  it('first line is the version comment', () => {
    expect(firstLine(readPlatform('x.md'))).toBe('<!-- postlane-version: 1.0.0 -->');
  });
});

describe('platforms/x.md — constraints', () => {
  it('states the 280-character hard limit', () => {
    expect(readPlatform('x.md')).toMatch(/280/);
  });

  it('states that only plain text is rendered (no markdown)', () => {
    const content = readPlatform('x.md').toLowerCase();
    expect(content).toMatch(/plain text|no markdown/);
  });

  it('states that URLs count as 23 characters (t.co wrapping)', () => {
    const content = readPlatform('x.md');
    expect(content).toMatch(/23/);
    expect(content.toLowerCase()).toMatch(/t\.co|url.*23|23.*url/);
  });

  it('states one hashtag maximum', () => {
    const content = readPlatform('x.md').toLowerCase();
    expect(content).toMatch(/one.*hashtag|hashtag.*one|1.*hashtag|hashtag.*max/);
  });

  it('describes tone as punchy and direct', () => {
    const content = readPlatform('x.md').toLowerCase();
    expect(content).toMatch(/punch|direct/);
  });

  it('does not contain any forbidden phrases', () => {
    assertNoForbiddenPhrases(readPlatform('x.md'), 'x.md');
  });
});

// ---------------------------------------------------------------------------
// platforms/bluesky.md (CHECKLIST_6 §6.3.2)
// ---------------------------------------------------------------------------

describe('platforms/bluesky.md — existence and structure', () => {
  it('exists at platforms/bluesky.md', () => {
    expect(existsSync(platformPath('bluesky.md'))).toBe(true);
  });

  it('first line is the version comment', () => {
    expect(firstLine(readPlatform('bluesky.md'))).toBe('<!-- postlane-version: 1.0.0 -->');
  });
});

describe('platforms/bluesky.md — constraints', () => {
  it('states the 300-character hard limit', () => {
    expect(readPlatform('bluesky.md')).toMatch(/300/);
  });

  it('states that bold and italic markdown are supported', () => {
    const content = readPlatform('bluesky.md').toLowerCase();
    expect(content).toMatch(/bold|italic|\*\*|\*_/);
  });

  it('states that URLs count at full character length (no t.co shortening)', () => {
    const content = readPlatform('bluesky.md').toLowerCase();
    expect(content).toMatch(/full.*(length|character)|url.*full|no.*t\.co|t\.co/);
  });

  it('does not contain any forbidden phrases', () => {
    assertNoForbiddenPhrases(readPlatform('bluesky.md'), 'bluesky.md');
  });
});

// ---------------------------------------------------------------------------
// platforms/mastodon.md (CHECKLIST_6 §6.3.3)
// ---------------------------------------------------------------------------

describe('platforms/mastodon.md — existence and structure', () => {
  it('exists at platforms/mastodon.md', () => {
    expect(existsSync(platformPath('mastodon.md'))).toBe(true);
  });

  it('first line is the version comment', () => {
    expect(firstLine(readPlatform('mastodon.md'))).toBe('<!-- postlane-version: 1.0.0 -->');
  });
});

describe('platforms/mastodon.md — constraints', () => {
  it('states the 500-character hard limit', () => {
    expect(readPlatform('mastodon.md')).toMatch(/500/);
  });

  it('documents supported HTML tags', () => {
    const content = readPlatform('mastodon.md');
    expect(content).toMatch(/<b>|<i>|<a>/);
  });

  it('states that URLs count as 23 characters', () => {
    const content = readPlatform('mastodon.md');
    expect(content).toMatch(/23/);
  });

  it('cautions against using the extra space to be verbose', () => {
    const content = readPlatform('mastodon.md').toLowerCase();
    expect(content).toMatch(/verbose|not.*verbose|deeper|technical/);
  });

  it('documents content warning (CW) prefix behaviour', () => {
    const content = readPlatform('mastodon.md').toLowerCase();
    expect(content).toMatch(/cw:|content warning/);
  });

  it('does not contain any forbidden phrases', () => {
    assertNoForbiddenPhrases(readPlatform('mastodon.md'), 'mastodon.md');
  });
});
