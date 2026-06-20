import * as XLSX from 'xlsx';

/**
 * Converts XLSX (Excel) file's ArrayBuffer into Markdown tables.
 * Loops through all sheets in the workbook.
 */
export function convertXlsxToMarkdown(arrayBuffer: ArrayBuffer): string {
  try {
    // Read the workbook from ArrayBuffer
    const workbook = XLSX.read(new Uint8Array(arrayBuffer), { type: 'array' });
    let markdownOutput = '';

    workbook.SheetNames.forEach((sheetName) => {
      const sheet = workbook.Sheets[sheetName];
      
      // Get raw data as array of arrays
      const data = XLSX.utils.sheet_to_json<unknown[]>(sheet, { header: 1, defval: '' });
      if (data.length === 0) return;

      markdownOutput += `### Sheet: ${sheetName}\n\n`;

      // Determine max columns
      let maxCols = 0;
      data.forEach(row => {
        if (row.length > maxCols) {
          maxCols = row.length;
        }
      });

      if (maxCols === 0) {
        markdownOutput += '*No data available in this sheet.*\n\n';
        return;
      }

      data.forEach((row, rowIndex) => {
        // Pad row to ensure consistent table structure
        const paddedRow = [...row];
        while (paddedRow.length < maxCols) {
          paddedRow.push('');
        }

        // Escape pipes and handle newlines
        const cleanedCells = paddedRow.map(cell => {
          const valStr = cell !== null && cell !== undefined ? String(cell).trim() : '';
          return valStr.replace(/\|/g, '\\|').replace(/\n/g, ' <br> ');
        });

        markdownOutput += '| ' + cleanedCells.join(' | ') + ' |\n';

        // Add table separator after header row
        if (rowIndex === 0) {
          const separatorCells = Array(maxCols).fill('---');
          markdownOutput += '| ' + separatorCells.join(' | ') + ' |\n';
        }
      });

      markdownOutput += '\n';
    });

    return markdownOutput.trim() + '\n';
  } catch (error: unknown) {
    console.error('Excel processing error:', error);
    const msg = error instanceof Error ? error.message : 'Failed to parse Excel file. Please make sure it is a valid spreadsheet.';
    throw new Error(msg);
  }
}

export default convertXlsxToMarkdown;
