import { ImageResponse } from 'next/og';

// Rendered at build time and emitted as a static PNG, so it works with `output: 'export'`.
// Required for `output: 'export'`, which rejects route handlers without a static config.
export const dynamic = 'force-static';
export const alt = 'Ahmad Rizqy Yourin — Fullstack Developer based in Jakarta';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

const stack = ['Next.js', 'Laravel', 'Go', 'PostgreSQL'];

// Mirrors the site: warm neutral ground, near-black ink, one orange accent, big tight type.
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', width: '100%', height: '100%', padding: 72, background: '#eae9e5', color: '#0b0c0f', fontFamily: 'sans-serif' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', fontSize: 34, fontWeight: 700, letterSpacing: '-1px' }}>
            yourin<span style={{ color: '#ff4d00' }}>.</span>
          </div>
          <div style={{ display: 'flex', fontSize: 22, color: '#55565b', letterSpacing: '2px', textTransform: 'uppercase' }}>Jakarta · ID</div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', fontSize: 112, fontWeight: 700, letterSpacing: '-5px', lineHeight: 0.98 }}>
            I build fast,&nbsp;<span style={{ color: '#ff4d00' }}>solid</span>
          </div>
          <div style={{ display: 'flex', fontSize: 112, fontWeight: 700, letterSpacing: '-5px', lineHeight: 0.98 }}>web apps.</div>
          <div style={{ display: 'flex', marginTop: 28, fontSize: 32, color: '#3a3b40' }}>Ahmad Rizqy Yourin · Fullstack Developer</div>
        </div>
        <div style={{ display: 'flex', gap: 12 }}>
          {stack.map(item => (
            <div key={item} style={{ display: 'flex', padding: '10px 22px', borderRadius: 999, background: '#0b0c0f', color: '#eae9e5', fontSize: 22 }}>{item}</div>
          ))}
        </div>
      </div>
    ),
    size,
  );
}
