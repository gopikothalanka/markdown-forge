import Papa from 'papaparse';

/**
 * Converts CSV content string into a Markdown table.
 */
export function convertCsvToMarkdown(csvText: string): string {
  if (!csvText || csvText.trim() === '') return '';

  const parsed = Papa.parse<string[]>(csvText, {
    skipEmptyLines: 'greedy',
  });

  const data = parsed.data;
  if (data.length === 0) return '';

  // Determine the maximum number of columns in any row to keep the table uniform
  let maxCols = 0;
  data.forEach(row => {
    if (row.length > maxCols) {
      maxCols = row.length;
    }
  });

  if (maxCols === 0) return '';

  let markdownTable = '\n';

  data.forEach((row, rowIndex) => {
    // Pad row with empty cells if it's shorter than maxCols
    const paddedRow = [...row];
    while (paddedRow.length < maxCols) {
      paddedRow.push('');
    }

    // Clean cell text: escape pipe characters and replace newlines with space or HTML break
    const cleanedCells = paddedRow.map(cell => {
      const cleanVal = (cell || '').trim();
      return cleanVal.replace(/\|/g, '\\|').replace(/\n/g, ' <br> ');
    });

    markdownTable += '| ' + cleanedCells.join(' | ') + ' |\n';

    // Insert separator line after the header (first row)
    if (rowIndex === 0) {
      const separatorCells = Array(maxCols).fill('---');
      markdownTable += '| ' + separatorCells.join(' | ') + ' |\n';
    }
  });

  return markdownTable + '\n';
}

export default convertCsvToMarkdown;
