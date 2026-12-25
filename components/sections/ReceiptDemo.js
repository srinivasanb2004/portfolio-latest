'use client';

import { useEffect, useRef, useState } from 'react';
import { ScanLine } from 'lucide-react';
import styles from './Lab.module.css';

const samples = [
  ['GARDEN CAFE', '2026-11-16', 'COFFEE', '120.00', 'SANDWICH', '180.00', '300.00'],
  ['PAPER HOUSE', '2026-12-03', 'NOTEBOOK', '245.00', 'PENS', '85.50', '330.50'],
];
const width = 13, height = 30, columns = 22;
const alphabet = ' ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789.-';

function drawLine(ctx, text, row) {
  ctx.font = '17px monospace';
  ctx.fillStyle = '#171622';
  [...text].forEach((char, col) => ctx.fillText(char, col * width + 1, row * height + 21));
}

function paint(canvas, [shop, date, first, a, second, b, total]) {
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  const line = (label, value) => label + value.padStart(columns - label.length);
  [shop, date, '-'.repeat(columns), line(first, a), line(second, b), '-'.repeat(columns), line('TOTAL INR', total)].forEach((text, row) => drawLine(ctx, text, row));
}

// Fixed-grid OCR. Compare each cell's ink mask with the same font rendered locally.
function recognize(canvas) {
  const sheet = document.createElement('canvas');
  sheet.width = width * alphabet.length;
  sheet.height = height;
  drawLine(sheet.getContext('2d'), alphabet, 0);
  function reader(image) {
    const pixels = image.getContext('2d').getImageData(0, 0, image.width, image.height).data;
    return (x, y) => {
      let mask = '';
      for (let row = 0; row < height; row++) {
        for (let col = 0; col < width; col++) {
          const offset = (y * height + row) * image.width + x * width + col;
          mask += pixels[offset * 4 + 3] > 64 ? '1' : '0';
        }
      }
      return mask;
    };
  }
  const template = reader(sheet);
  const glyphs = new Map([...alphabet].map((char, i) => [template(i, 0), char]));
  const cell = reader(canvas);
  const lines = Array.from({length: 7}, (_, row) =>
    Array.from({length: columns}, (_, col) => glyphs.get(cell(col, row)) ?? '?').join('').trim());
  const [merchant, date, , first, second, , total] = lines;
  const amount = text => Number(text.split(' ').pop());
  if (lines.join('').includes('?') || Math.round((amount(first) + amount(second)) * 100) !== Math.round(amount(total) * 100)) {
    throw new Error('Could not verify the sample total.');
  }
  return { Merchant: merchant, Date: date, Items: [first, second].map(line => line.replace(/\s+/, ' · ₹')).join('\n'), Total: '₹' + amount(total).toFixed(2) };
}

export default function ReceiptDemo() {
  const ref = useRef(null);
  const [sample, setSample] = useState(0);
  const [result, setResult] = useState(null);
  useEffect(() => { paint(ref.current, samples[sample]); }, [sample]);
  function scan() {
    try { setResult(recognize(ref.current)); }
    catch { setResult({ Error: 'Unable to read this sample in your browser.' }); }
  }
  return <>
    <div>
      <h3>Read a receipt</h3>
      <p>Local OCR compares pixels with letter templates. This demo supports the two fixed layouts below.</p>
      <label>Sample receipt<select value={sample} onChange={event => { setResult(null); setSample(Number(event.target.value)); }}>
        <option value="0">Café</option><option value="1">Stationery shop</option>
      </select></label>
      <canvas className={styles.paper} width={width * columns} height={height * 7} ref={ref} aria-label="Sample receipt image" />
      <button onClick={scan} className={styles.run}><ScanLine size={17} /> Scan receipt</button>
    </div>
    <div className={styles.output} aria-live="polite">
      <span>Extracted fields</span>
      {result ? Object.entries(result).map(([key, value]) => <div key={key}><small>{key}</small><p>{value}</p></div>) :
        <p>Scan to extract the merchant, date and items, then check the total against the line items.</p>}
      {result?.Total && <small>✓ Total matches both items</small>}
    </div>
  </>;
}
