import { ImageResponse } from 'next/og';

export const alt = 'SYFA Studio — Final-Year Software Projects, Hands-On Courses & Internships';
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          backgroundColor: '#F7F6F2',
          color: '#111318',
          padding: '64px 72px',
          fontFamily: 'system-ui, -apple-system, sans-serif',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <div
              style={{
                width: '48px',
                height: '48px',
                borderRadius: '12px',
                backgroundColor: '#111318',
                color: '#FFFFFF',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '24px',
                fontWeight: 800,
              }}
            >
              S
            </div>
            <span style={{ fontSize: '28px', fontWeight: 800, letterSpacing: '-0.02em' }}>
              SYFA Studio
            </span>
          </div>

          <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
            <div style={{ width: '14px', height: '14px', borderRadius: '999px', backgroundColor: '#2451FF' }} />
            <div style={{ width: '14px', height: '14px', borderRadius: '999px', backgroundColor: '#00B274' }} />
            <div style={{ width: '14px', height: '14px', borderRadius: '999px', backgroundColor: '#E59D00' }} />
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', maxWidth: '940px' }}>
          <span
            style={{
              fontSize: '20px',
              fontWeight: 700,
              color: '#2451FF',
              textTransform: 'uppercase',
              letterSpacing: '0.08em',
            }}
          >
            Final-Year Projects · Courses · Internships · IPT
          </span>
          <h1
            style={{
              margin: 0,
              fontSize: '64px',
              fontWeight: 800,
              lineHeight: 1.06,
              letterSpacing: '-0.03em',
            }}
          >
            Build software projects you can actually defend.
          </h1>
          <p
            style={{
              margin: 0,
              fontSize: '26px',
              lineHeight: 1.4,
              color: '#4B505B',
            }}
          >
            Hands-on engineering mentorship, viva walkthroughs, and practical coding sprints for CS, IT, MCA, BCA, and Diploma students.
          </p>
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            borderTop: '2px solid #E2DFD7',
            paddingTop: '24px',
            fontSize: '20px',
            color: '#4B505B',
          }}
        >
          <span>10 Reference Project Tracks · 8 Practical Courses</span>
          <span style={{ fontWeight: 700, color: '#111318' }}>SYFA Studio</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
