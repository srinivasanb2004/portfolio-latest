function decodeText(input: string) {
  const bytes = Uint8Array.from(atob(input), character => character.charCodeAt(0));
  return new TextDecoder('utf-8', { fatal: true }).decode(bytes);
}

export function convert(tool: string, input: string, reverse: boolean) {
  if (tool === 'JSON') return JSON.stringify(JSON.parse(input), null, reverse ? undefined : 2);
  if (tool === 'JWT') {
    const parts = input.trim().split('.');
    if (parts.length !== 3 || !parts.slice(0, 2).every(part => /^[\w-]+$/.test(part)) || !/^[\w-]*$/.test(parts[2])) {
      throw new Error('Enter a three-part JWT in compact form.');
    }
    const [header, payload] = parts.slice(0, 2).map(part => {
      const value = JSON.parse(decodeText(part.replace(/-/g, '+').replace(/_/g, '/')));
      if (!value || typeof value !== 'object' || Array.isArray(value)) throw new Error('Expected a JSON object in the token.');
      return value;
    });
    return JSON.stringify({ header, payload }, null, 2);
  }
  if (reverse) return decodeText(input);
  return btoa(Array.from(new TextEncoder().encode(input), byte => String.fromCharCode(byte)).join(''));
}
