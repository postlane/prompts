// SPDX-License-Identifier: BUSL-1.1

export const FORBIDDEN_PHRASES = [
  'Excited to share',
  'Thrilled to announce',
  'Game-changing',
  'Revolutionary',
  'Groundbreaking',
  'Dive into',
  'Delve into',
  'Leverage',
  'Seamlessly',
  'The future of',
  "I'm proud to",
  "I'm humbled to",
] as const;

export type ForbiddenPhrase = (typeof FORBIDDEN_PHRASES)[number];

export interface ValidationViolation {
  phrase: string;
  position: number;
}

export function validateLlmResponse(response: string): ValidationViolation[] {
  const lower = response.toLowerCase();
  const violations: ValidationViolation[] = [];
  for (const phrase of FORBIDDEN_PHRASES) {
    const position = lower.indexOf(phrase.toLowerCase());
    if (position !== -1) {
      violations.push({ phrase, position });
    }
  }
  return violations;
}
