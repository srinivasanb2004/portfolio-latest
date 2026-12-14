self.onmessage = ({ data: { pattern, flags, input } }) => {
  try {
    const regex = new RegExp(pattern, flags);
    const matches = flags.includes('g') ? input.matchAll(regex) : [regex.exec(input)];
    const lines = [];
    for (const match of matches) {
      if (!match) break;
      if (lines.length === 100) {
        lines.push('Showing the first 100 matches.');
        break;
      }
      lines.push(match.index + '  ' + JSON.stringify(Array.from(match)));
    }
    self.postMessage({ text: lines.join('\n') || 'No matches.' });
  } catch (error) {
    self.postMessage({ error: error.message });
  }
};
