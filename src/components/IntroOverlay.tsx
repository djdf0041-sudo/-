import { useEffect, useRef } from 'react';
import gsap from 'gsap';

interface Props {
  onComplete: () => void;
}

export default function IntroOverlay({ onComplete }: Props) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const taglineRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const curtainLeftRef = useRef<HTMLDivElement>(null);
  const curtainRightRef = useRef<HTMLDivElement>(null);
  const subRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      onComplete();
      if (overlayRef.current) overlayRef.current.style.display = 'none';
      return;
    }

    const tl = gsap.timeline({
      onComplete: () => {
        onComplete();
        if (overlayRef.current) {
          gsap.to(overlayRef.current, {
            opacity: 0,
            duration: 0.4,
            onComplete: () => {
              if (overlayRef.current) overlayRef.current.style.display = 'none';
            }
          });
        }
      }
    });

    // 1. Show tagline
    tl.fromTo(taglineRef.current,
      { opacity: 0, y: 18 },
      { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out' },
      0.3
    );

    tl.fromTo(subRef.current,
      { opacity: 0, y: 12 },
      { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' },
      0.8
    );

    // 2. Hold
    tl.to({}, { duration: 0.9 });

    // 3. Fade tagline out
    tl.to([taglineRef.current, subRef.current], {
      opacity: 0,
      y: -10,
      duration: 0.5,
      ease: 'power2.in'
    });

    // 4. Draw the center line
    tl.fromTo(lineRef.current,
      { scaleX: 0 },
      { scaleX: 1, duration: 0.7, ease: 'power2.inOut' },
      '-=0.1'
    );

    // 5. Curtains slide open
    tl.to(curtainLeftRef.current, {
      x: '-100%',
      duration: 1.1,
      ease: 'power4.inOut'
    }, '+=0.15');

    tl.to(curtainRightRef.current, {
      x: '100%',
      duration: 1.1,
      ease: 'power4.inOut'
    }, '<');

    tl.to(lineRef.current, {
      opacity: 0,
      duration: 0.3
    }, '<+0.6');

  }, [onComplete]);

  return (
    <div
      ref={overlayRef}
      id="intro-overlay"
      role="presentation"
      aria-hidden="true"
    >
      {/* Tagline content */}
      <div ref={taglineRef} style={{ opacity: 0, position: 'relative', zIndex: 4, textAlign: 'center' }}>
        <p style={{
          fontFamily: 'Cormorant Garamond, serif',
          fontSize: 'clamp(2rem, 5vw, 3.5rem)',
          fontWeight: 300,
          letterSpacing: '0.15em',
          color: '#f5f0e8',
          lineHeight: 1.2
        }}>
          KAT <span style={{
            background: 'linear-gradient(135deg, #e8c97a, #c9a84c)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text'
          }}>GROUP</span>
        </p>
      </div>

      <div ref={subRef} style={{ opacity: 0, position: 'relative', zIndex: 4, textAlign: 'center', marginTop: '1rem' }}>
        <p style={{
          fontFamily: 'Inter, sans-serif',
          fontSize: '0.75rem',
          letterSpacing: '0.3em',
          textTransform: 'uppercase',
          color: 'rgba(245, 240, 232, 0.4)'
        }}>
          Скупка катализаторов · ДНР
        </p>
      </div>

      {/* Center line */}
      <div ref={lineRef} className="intro-line" style={{ transform: 'scaleX(0)' }} />

      {/* Curtains */}
      <div ref={curtainLeftRef} className="intro-curtain-left" />
      <div ref={curtainRightRef} className="intro-curtain-right" />
    </div>
  );
}
