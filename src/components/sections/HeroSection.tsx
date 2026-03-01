import { useRef, useEffect } from 'react';
import gsap from 'gsap';

interface Props {
  onScrollToCalc: () => void;
}

export default function HeroSection({ onScrollToCalc }: Props) {
  const headRef = useRef<HTMLHeadingElement>(null);
  const subRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const decoRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tl = gsap.timeline({ delay: 0.2 });
    tl.fromTo(headRef.current, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 1, ease: 'power3.out' });
    tl.fromTo(subRef.current, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' }, '-=0.5');
    tl.fromTo(ctaRef.current, { opacity: 0, y: 15 }, { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' }, '-=0.4');
    tl.fromTo(decoRef.current, { opacity: 0 }, { opacity: 1, duration: 1, ease: 'power2.out' }, '-=0.5');
  }, []);

  return (
    <section className="panel" aria-label="Главная">
      {/* Background grid */}
      <div style={{
        position: 'absolute',
        inset: 0,
        backgroundImage: `
          linear-gradient(rgba(201,168,76,0.04) 1px, transparent 1px),
          linear-gradient(90deg, rgba(201,168,76,0.04) 1px, transparent 1px)
        `,
        backgroundSize: '80px 80px',
        pointerEvents: 'none'
      }} />

      {/* Radial glow */}
      <div style={{
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        width: '60vw',
        height: '60vh',
        background: 'radial-gradient(ellipse, rgba(201,168,76,0.07) 0%, transparent 70%)',
        pointerEvents: 'none'
      }} />

      {/* Corner deco */}
      <div ref={decoRef} style={{ opacity: 0, position: 'absolute', top: '2rem', left: '2rem' }}>
        <div style={{ width: 40, height: 40, borderTop: '1px solid rgba(201,168,76,0.4)', borderLeft: '1px solid rgba(201,168,76,0.4)' }} />
      </div>
      <div style={{ position: 'absolute', top: '2rem', right: '2rem' }}>
        <div style={{ width: 40, height: 40, borderTop: '1px solid rgba(201,168,76,0.4)', borderRight: '1px solid rgba(201,168,76,0.4)' }} />
      </div>
      <div style={{ position: 'absolute', bottom: '2rem', left: '2rem' }}>
        <div style={{ width: 40, height: 40, borderBottom: '1px solid rgba(201,168,76,0.4)', borderLeft: '1px solid rgba(201,168,76,0.4)' }} />
      </div>
      <div style={{ position: 'absolute', bottom: '2rem', right: '2rem' }}>
        <div style={{ width: 40, height: 40, borderBottom: '1px solid rgba(201,168,76,0.4)', borderRight: '1px solid rgba(201,168,76,0.4)' }} />
      </div>

      {/* Main content */}
      <div style={{
        position: 'absolute',
        inset: 0,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '4rem 2rem',
        textAlign: 'center'
      }}>
        <p style={{
          fontFamily: 'Inter, sans-serif',
          fontSize: '0.6875rem',
          letterSpacing: '0.35em',
          textTransform: 'uppercase',
          color: 'rgba(201,168,76,0.7)',
          marginBottom: '1.5rem'
        }}>
          Скупка · Оценка · ДНР
        </p>

        <h1
          ref={headRef}
          style={{
            opacity: 0,
            fontFamily: 'Cormorant Garamond, serif',
            fontSize: 'clamp(2.8rem, 7vw, 5.5rem)',
            fontWeight: 300,
            lineHeight: 1.1,
            letterSpacing: '-0.01em',
            color: '#f5f0e8',
            maxWidth: '800px',
            marginBottom: '1.5rem'
          }}
        >
          Скупка{' '}
          <span className="text-gold-gradient" style={{ fontStyle: 'italic' }}>
            катализаторов
          </span>
          <br />
          по всему{' '}
          <span style={{ color: 'rgba(245,240,232,0.5)' }}>ДНР</span>
        </h1>

        <div className="gold-line" style={{ width: 80, margin: '0 auto 1.5rem' }} />

        <p
          ref={subRef}
          style={{
            opacity: 0,
            fontFamily: 'Inter, sans-serif',
            fontSize: 'clamp(0.875rem, 1.5vw, 1.0625rem)',
            color: 'rgba(245,240,232,0.55)',
            maxWidth: 520,
            lineHeight: 1.7,
            fontWeight: 300,
            marginBottom: '2.5rem'
          }}
        >
          Честная оценка. Быстрый расчёт. Работаем во всех городах ДНР.
          <br />
          Авторынок «Скиф», Макеевка.
        </p>

        <div ref={ctaRef} style={{ opacity: 0, display: 'flex', gap: '1rem', flexWrap: 'wrap', justifyContent: 'center' }}>
          <button
            className="btn-primary animate-pulse-gold"
            onClick={onScrollToCalc}
            aria-label="Перейти к калькулятору оценки"
          >
            <span>Рассчитать цену</span>
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" style={{ position: 'relative', zIndex: 1 }}>
              <path d="M1 7h12M7 1l6 6-6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>

          <a
            href="tel:+79491300013"
            className="btn-outline"
            aria-label="Позвонить нам"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.53 7.18 19.79 19.79 0 01.47 4.55 2 2 0 012.44 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.91 9.91a16 16 0 006.72 6.72l.78-.78a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/>
            </svg>
            +7 (949) 130-00-13
          </a>
        </div>
      </div>

      {/* Bottom label */}
      <div style={{
        position: 'absolute',
        bottom: '3rem',
        left: 0,
        right: 0,
        display: 'flex',
        justifyContent: 'center',
        gap: '2rem',
        padding: '0 2rem'
      }}>
        {['Авто катализаторы', 'Промышленные', 'ДНР — все города'].map((item) => (
          <div key={item} style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            fontSize: '0.6875rem',
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            color: 'rgba(245,240,232,0.35)'
          }}>
            <div style={{ width: 4, height: 4, background: 'rgba(201,168,76,0.5)', borderRadius: '50%' }} />
            {item}
          </div>
        ))}
      </div>
    </section>
  );
}
