// SPDX-License-Identifier: BUSL-1.1

import { describe, it, expect } from 'vitest';
import { validateLlmResponse, FORBIDDEN_PHRASES } from './validation.js';

describe('validateLlmResponse — clean input', () => {
  it('returns empty array for a clean response', () => {
    expect(validateLlmResponse('v0.4.0 ships dark mode and a timezone fix.')).toHaveLength(0);
  });
});

describe('validateLlmResponse — forbidden phrases', () => {
  it('detects "Excited to share"', () => {
    const errors = validateLlmResponse('Excited to share our new release!');
    expect(errors.length).toBeGreaterThan(0);
    expect(errors.map((e) => e.phrase)).toContain('Excited to share');
  });

  it('detects "Thrilled to announce"', () => {
    const errors = validateLlmResponse('Thrilled to announce v1.0.');
    expect(errors.map((e) => e.phrase)).toContain('Thrilled to announce');
  });

  it('detects "Game-changing"', () => {
    const errors = validateLlmResponse('This is a game-changing release.');
    expect(errors.map((e) => e.phrase)).toContain('Game-changing');
  });

  it('detects "Dive into"', () => {
    const errors = validateLlmResponse('Dive into the new features.');
    expect(errors.map((e) => e.phrase)).toContain('Dive into');
  });

  it('detects "Seamlessly"', () => {
    const errors = validateLlmResponse('It works seamlessly with your workflow.');
    expect(errors.map((e) => e.phrase)).toContain('Seamlessly');
  });

  it('detects "The future of"', () => {
    const errors = validateLlmResponse('The future of scheduling is here.');
    expect(errors.map((e) => e.phrase)).toContain('The future of');
  });

  it("detects \"I'm proud to\"", () => {
    const errors = validateLlmResponse("I'm proud to share this.");
    expect(errors.map((e) => e.phrase)).toContain("I'm proud to");
  });

  it('detects "Leverage" (as a verb)', () => {
    const errors = validateLlmResponse('We leverage the latest AI models to generate posts.');
    expect(errors.map((e) => e.phrase)).toContain('Leverage');
  });

  it("detects \"I'm humbled to\"", () => {
    const errors = validateLlmResponse("I'm humbled to announce our partnership.");
    expect(errors.map((e) => e.phrase)).toContain("I'm humbled to");
  });

  it('returns the position of the match', () => {
    const text = 'Hello world. Seamlessly integrates.';
    const errors = validateLlmResponse(text);
    const seamless = errors.find((e) => e.phrase === 'Seamlessly');
    expect(seamless?.position).toBe(text.toLowerCase().indexOf('seamlessly'));
  });

  it('is case-insensitive', () => {
    const errors = validateLlmResponse('EXCITED TO SHARE our update.');
    expect(errors.map((e) => e.phrase)).toContain('Excited to share');
  });

  it('detects multiple violations in one response', () => {
    const errors = validateLlmResponse('Excited to share this game-changing release.');
    expect(errors.length).toBeGreaterThanOrEqual(2);
  });
});

describe('FORBIDDEN_PHRASES export', () => {
  it('exports a non-empty tuple of phrases', () => {
    expect(FORBIDDEN_PHRASES.length).toBeGreaterThan(0);
  });
});
