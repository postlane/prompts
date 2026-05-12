// SPDX-License-Identifier: MIT

export type SkillOutputType = 'social_post' | 'markdown_file';

const VALID_OUTPUT_TYPES = ['social_post', 'markdown_file'] as const;

/** Parse `output_type` from a skill file's YAML frontmatter block.
 *
 * The frontmatter block is a `---`-delimited section immediately after the
 * version comment. Returns `social_post` when no frontmatter or no
 * `output_type` field is present. Throws for unknown values.
 */
export function parseSkillOutputType(content: string): SkillOutputType {
  const match = content.match(/^---\n([\s\S]*?)\n---/m);
  if (!match) {
    return 'social_post';
  }

  const frontmatter = match[1] ?? '';
  const typeMatch = frontmatter.match(/^output_type:\s*(.+)$/m);
  if (!typeMatch) {
    return 'social_post';
  }

  const value = typeMatch[1]?.trim() ?? '';
  if (!VALID_OUTPUT_TYPES.includes(value as SkillOutputType)) {
    throw new Error(
      `Unknown output_type: "${value}". Valid values: ${VALID_OUTPUT_TYPES.join(', ')}`,
    );
  }

  return value as SkillOutputType;
}
