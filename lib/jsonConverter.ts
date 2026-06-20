/**
 * Converts a JSON string into a formatted Markdown code block.
 */
export function convertJsonToMarkdown(jsonText: string): string {
  if (!jsonText || jsonText.trim() === '') return '';

  try {
    const parsed = JSON.parse(jsonText);
    const formattedJson = JSON.stringify(parsed, null, 2);
    return `\`\`\`json\n${formattedJson}\n\`\`\`\n`;
  } catch (error: unknown) {
    console.error('JSON parsing error:', error);
    const msg = error instanceof Error ? error.message : 'Failed to parse JSON. Please verify that the file contains valid JSON format.';
    throw new Error(msg);
  }
}

export default convertJsonToMarkdown;
