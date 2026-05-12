// SPDX-License-Identifier: MIT
// Tests for 20.10 — content-type skills (output_type field and skill files)
// All tests must be RED before any implementation is written.

import { describe, it, expect } from 'vitest';
import { readFileSync, existsSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseSkillOutputType } from './skill-output-type.js';

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = resolve(__dirname, '..');

function commandPath(name: string): string {
  return resolve(root, 'commands', name);
}

function testCasePath(name: string): string {
  return resolve(root, 'test-cases', name);
}

function readCommand(name: string): string {
  return readFileSync(commandPath(name), 'utf8');
}

function readTestCase(name: string): string {
  return readFileSync(testCasePath(name), 'utf8');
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
// parseSkillOutputType — 20.10.1
// ---------------------------------------------------------------------------

describe('parseSkillOutputType', () => {
  it('returns social_post when skill file has no frontmatter block', () => {
    const content = '<!-- postlane-version: 1.0.0 -->\n\n# /draft-post\n\nSome instructions.';
    expect(parseSkillOutputType(content)).toBe('social_post');
  });

  it('returns markdown_file when frontmatter contains output_type: markdown_file', () => {
    const content = '<!-- postlane-version: 1.0.0 -->\n---\noutput_type: markdown_file\n---\n\n# /draft-newsletter';
    expect(parseSkillOutputType(content)).toBe('markdown_file');
  });

  it('returns social_post when frontmatter contains output_type: social_post', () => {
    const content = '<!-- postlane-version: 1.0.0 -->\n---\noutput_type: social_post\n---\n\n# /draft-x';
    expect(parseSkillOutputType(content)).toBe('social_post');
  });

  it('returns social_post when frontmatter block has no output_type field', () => {
    const content = '<!-- postlane-version: 1.0.0 -->\n---\nsome_other_field: value\n---\n\n# /draft-x';
    expect(parseSkillOutputType(content)).toBe('social_post');
  });

  it('throws for an unknown output_type value', () => {
    const content = '<!-- postlane-version: 1.0.0 -->\n---\noutput_type: video_post\n---\n\n# /draft-x';
    expect(() => parseSkillOutputType(content)).toThrow(/unknown output_type.*video_post/i);
  });
});

// ---------------------------------------------------------------------------
// draft-newsletter.md — 20.10.6
// ---------------------------------------------------------------------------

describe('draft-newsletter.md — existence and structure', () => {
  it('exists at commands/draft-newsletter.md', () => {
    expect(existsSync(commandPath('draft-newsletter.md'))).toBe(true);
  });

  it('first line is the version comment', () => {
    expect(firstLine(readCommand('draft-newsletter.md'))).toBe('<!-- postlane-version: 1.0.0 -->');
  });

  it('has output_type: markdown_file in frontmatter', () => {
    expect(parseSkillOutputType(readCommand('draft-newsletter.md'))).toBe('markdown_file');
  });
});

describe('draft-newsletter.md — content requirements', () => {
  it('instructs to draft a stakeholder update from recent git activity', () => {
    const content = readCommand('draft-newsletter.md').toLowerCase();
    expect(content).toMatch(/stakeholder|subscriber|reader/);
    expect(content).toMatch(/git|commit|recent/);
  });

  it('specifies newsletter.md as the output filename', () => {
    const content = readCommand('draft-newsletter.md');
    expect(content).toMatch(/newsletter\.md/);
  });

  it('does not contain any forbidden phrases', () => {
    assertNoForbiddenPhrases(readCommand('draft-newsletter.md'), 'draft-newsletter.md');
  });
});

// ---------------------------------------------------------------------------
// draft-investor-update.md — 20.10.7
// ---------------------------------------------------------------------------

describe('draft-investor-update.md — existence and structure', () => {
  it('exists at commands/draft-investor-update.md', () => {
    expect(existsSync(commandPath('draft-investor-update.md'))).toBe(true);
  });

  it('first line is the version comment', () => {
    expect(firstLine(readCommand('draft-investor-update.md'))).toBe('<!-- postlane-version: 1.0.0 -->');
  });

  it('has output_type: markdown_file in frontmatter', () => {
    expect(parseSkillOutputType(readCommand('draft-investor-update.md'))).toBe('markdown_file');
  });
});

describe('draft-investor-update.md — content requirements', () => {
  it('covers traction', () => {
    const content = readCommand('draft-investor-update.md').toLowerCase();
    expect(content).toMatch(/traction/);
  });

  it('covers progress', () => {
    const content = readCommand('draft-investor-update.md').toLowerCase();
    expect(content).toMatch(/progress/);
  });

  it('covers asks', () => {
    const content = readCommand('draft-investor-update.md').toLowerCase();
    expect(content).toMatch(/ask/);
  });

  it('covers next milestone', () => {
    const content = readCommand('draft-investor-update.md').toLowerCase();
    expect(content).toMatch(/milestone|next/);
  });

  it('specifies investor-update.md as the output filename', () => {
    const content = readCommand('draft-investor-update.md');
    expect(content).toMatch(/investor-update\.md/);
  });

  it('does not contain any forbidden phrases', () => {
    assertNoForbiddenPhrases(readCommand('draft-investor-update.md'), 'draft-investor-update.md');
  });
});

// ---------------------------------------------------------------------------
// draft-blog.md — 20.10.8
// ---------------------------------------------------------------------------

describe('draft-blog.md — existence and structure', () => {
  it('exists at commands/draft-blog.md', () => {
    expect(existsSync(commandPath('draft-blog.md'))).toBe(true);
  });

  it('first line is the version comment', () => {
    expect(firstLine(readCommand('draft-blog.md'))).toBe('<!-- postlane-version: 1.0.0 -->');
  });

  it('has output_type: markdown_file in frontmatter', () => {
    expect(parseSkillOutputType(readCommand('draft-blog.md'))).toBe('markdown_file');
  });
});

describe('draft-blog.md — content requirements', () => {
  it('references draft_output_dir for output routing', () => {
    const content = readCommand('draft-blog.md');
    expect(content).toMatch(/draft_output_dir/);
  });

  it('produces long-form output (mentions article, post, or long-form)', () => {
    const content = readCommand('draft-blog.md').toLowerCase();
    expect(content).toMatch(/article|long.form|blog post/);
  });

  it('does not instruct the model to schedule or queue the post', () => {
    const content = readCommand('draft-blog.md').toLowerCase();
    // The skill must not instruct scheduling — it may mention "not scheduled" as explanation
    expect(content).not.toMatch(/send to (the )?scheduler|queue.*for.*post|schedule this/);
  });

  it('does not contain any forbidden phrases', () => {
    assertNoForbiddenPhrases(readCommand('draft-blog.md'), 'draft-blog.md');
  });
});

// ---------------------------------------------------------------------------
// Newsletter test-case fixtures — 20.10.9 two-trigger test
// ---------------------------------------------------------------------------

describe('newsletter test-case fixtures — 20.10.9', () => {
  it('newsletter-1.md exists in test-cases/', () => {
    expect(existsSync(testCasePath('newsletter-1.md'))).toBe(true);
  });

  it('newsletter-2.md exists in test-cases/', () => {
    expect(existsSync(testCasePath('newsletter-2.md'))).toBe(true);
  });

  it('newsletter-1.md has no forbidden phrases', () => {
    assertNoForbiddenPhrases(readTestCase('newsletter-1.md'), 'newsletter-1.md');
  });

  it('newsletter-2.md has no forbidden phrases', () => {
    assertNoForbiddenPhrases(readTestCase('newsletter-2.md'), 'newsletter-2.md');
  });

  it('newsletter-1.md is within reasonable length (under 5000 chars) — 20.10.14', () => {
    expect(readTestCase('newsletter-1.md').length).toBeLessThan(5_000);
  });

  it('newsletter-2.md is within reasonable length (under 5000 chars) — 20.10.14', () => {
    expect(readTestCase('newsletter-2.md').length).toBeLessThan(5_000);
  });

  it('newsletter-1.md is substantive (at least 200 chars)', () => {
    expect(readTestCase('newsletter-1.md').length).toBeGreaterThan(200);
  });

  it('newsletter-2.md is substantive (at least 200 chars)', () => {
    expect(readTestCase('newsletter-2.md').length).toBeGreaterThan(200);
  });
});

// ---------------------------------------------------------------------------
// Investor update test-case fixtures — 20.10.9 two-trigger test
// ---------------------------------------------------------------------------

describe('investor-update test-case fixtures — 20.10.9', () => {
  it('investor-update-1.md exists in test-cases/', () => {
    expect(existsSync(testCasePath('investor-update-1.md'))).toBe(true);
  });

  it('investor-update-2.md exists in test-cases/', () => {
    expect(existsSync(testCasePath('investor-update-2.md'))).toBe(true);
  });

  it('investor-update-1.md has no forbidden phrases', () => {
    assertNoForbiddenPhrases(readTestCase('investor-update-1.md'), 'investor-update-1.md');
  });

  it('investor-update-2.md has no forbidden phrases', () => {
    assertNoForbiddenPhrases(readTestCase('investor-update-2.md'), 'investor-update-2.md');
  });

  it('investor-update-1.md contains a traction section', () => {
    const content = readTestCase('investor-update-1.md').toLowerCase();
    expect(content).toMatch(/traction/);
  });

  it('investor-update-2.md contains a traction section', () => {
    const content = readTestCase('investor-update-2.md').toLowerCase();
    expect(content).toMatch(/traction/);
  });
});

// ---------------------------------------------------------------------------
// Blog test-case fixtures — 20.10.9 two-trigger test
// ---------------------------------------------------------------------------

describe('blog test-case fixtures — 20.10.9', () => {
  it('blog-1.md exists in test-cases/', () => {
    expect(existsSync(testCasePath('blog-1.md'))).toBe(true);
  });

  it('blog-2.md exists in test-cases/', () => {
    expect(existsSync(testCasePath('blog-2.md'))).toBe(true);
  });

  it('blog-1.md has no forbidden phrases', () => {
    assertNoForbiddenPhrases(readTestCase('blog-1.md'), 'blog-1.md');
  });

  it('blog-2.md has no forbidden phrases', () => {
    assertNoForbiddenPhrases(readTestCase('blog-2.md'), 'blog-2.md');
  });
});
