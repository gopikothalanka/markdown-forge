import TurndownService from 'turndown';

export function convertHtmlToMarkdown(html: string): string {
  if (!html || html.trim() === '') return '';

  const turndownService = new TurndownService({
    headingStyle: 'atx',
    hr: '---',
    bulletListMarker: '-',
    codeBlockStyle: 'fenced',
    emDelimiter: '*',
    strongDelimiter: '**',
  });

  // Keep code blocks formatted nicely
  turndownService.addRule('preCode', {
    filter: function (node) {
      return (
        node.nodeName === 'PRE' &&
        node.firstChild !== null &&
        node.firstChild.nodeName === 'CODE'
      );
    },
    replacement: function (content, node) {
      const codeElem = node.firstChild as HTMLElement;
      const className = codeElem.className || '';
      const language = className.replace(/language-/, '') || '';
      return '\n```' + language + '\n' + codeElem.textContent + '\n```\n';
    }
  });

  // HTML Table to Markdown Table conversion rule
  turndownService.addRule('tables', {
    filter: 'table',
    replacement: function (content, node) {
      const tableNode = node as HTMLTableElement;
      const rows = Array.from(tableNode.rows);
      if (rows.length === 0) return '';

      let markdownTable = '\n';


      rows.forEach((row, rowIndex) => {
        const cells = Array.from(row.cells);
        const cellTexts = cells.map(cell => {
          // Format internal cell HTML tags to Markdown before joining, but clean up double lines
          const innerMarkdown = turndownService.turndown(cell.innerHTML).trim();
          return innerMarkdown.replace(/\n/g, ' <br> ');
        });

        markdownTable += '| ' + cellTexts.join(' | ') + ' |\n';

        // Add headers separator line
        if (rowIndex === 0) {
          const separatorRow = cells.map(() => '---');
          markdownTable += '| ' + separatorRow.join(' | ') + ' |\n';
        }
      });

      return markdownTable + '\n';
    }
  });

  return turndownService.turndown(html);
}
export default convertHtmlToMarkdown;
