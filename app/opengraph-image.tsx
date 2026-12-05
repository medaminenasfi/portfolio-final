import { ImageResponse } from 'next/og'
import { OWNER } from '@/lib/site-config'

export const alt = `${OWNER.name} — Full-Stack Developer & Mobile App Developer`
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'
export const dynamic = 'force-static'

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          background: '#f4f3ef',
          padding: '64px 72px',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <div
            style={{
              width: 14,
              height: 14,
              borderRadius: '50%',
              background: '#e5fa53',
              border: '2px solid #171714',
            }}
          />
          <span style={{ fontSize: 22, fontWeight: 700, letterSpacing: 4, color: '#171714' }}>
            PORTFOLIO · 2026
          </span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          <div style={{ fontSize: 88, fontWeight: 700, letterSpacing: '-4px', color: '#171714', lineHeight: 1 }}>
            {OWNER.name}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', fontSize: 34, fontWeight: 600, color: '#171714', lineHeight: 1.25 }}>
            Full-Stack Developer <span style={{ background: '#e5fa53', padding: '0 10px' }}>&amp;</span> Mobile App Developer
          </div>
          <div style={{ fontSize: 24, color: '#686860' }}>
            Web platforms · Cross-platform mobile apps · Tunisia
          </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontSize: 20, color: '#686860' }}>medaminenasfy@gmail.com</span>
          <span style={{ fontSize: 20, fontWeight: 700, color: '#171714', border: '2px solid #171714', padding: '10px 22px' }}>
            Available for freelance
          </span>
        </div>
      </div>
    ),
    size
  )
}
