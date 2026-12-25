import { ImageResponse } from 'next/og';

export const alt = 'Srinivasan B · Full Stack & AI Developer in Coimbatore, India';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function SocialCard() {
  return new ImageResponse(
    <div style={{
      display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
      width: '100%', height: '100%', padding: 76, color: '#f7f7ff',
      background: 'linear-gradient(110deg, #06060d 35%, #241753 100%)',
    }}>
      <div style={{ display: 'flex', fontSize: 43, fontWeight: 700 }}>SB<span style={{ color: '#b099ff' }}>.</span></div>
      <div style={{ display: 'flex', flexDirection: 'column' }}>
        <div style={{ fontSize: 100, fontWeight: 700, letterSpacing: -5 }}>Srinivasan B</div>
        <div style={{ fontSize: 47, color: '#bcaaff' }}>Full Stack &amp; AI Developer</div>
      </div>
      <div style={{ fontSize: 27, color: '#90e8fa' }}>Coimbatore, India</div>
      <svg width="420" height="530" viewBox="0 0 420 530" style={{ position: 'absolute', right: 44, top: 50 }}>
        {Array.from({ length: 24 }, (_, i) => (
          <ellipse key={i} cx="210" cy="265" rx="185" ry={38 + i * 4} transform={`rotate(${i * 7.5} 210 265)`}
            stroke={i < 12 ? '#b099ff' : '#55dbf6'} strokeWidth="1.8" fill="none" />
        ))}
      </svg>
    </div>, size
  );
}
