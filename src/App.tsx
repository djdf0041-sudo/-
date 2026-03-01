import { useEffect, useRef, useState, useCallback } from 'react';
import IntroOverlay from './components/IntroOverlay';
import HeroSection from './components/sections/HeroSection';
import CalculatorSection from './components/sections/CalculatorSection';
import AcceptSection from './components/sections/AcceptSection';
import HowSection from './components/sections/HowSection';
import FaqSection from './components/sections/FaqSection';
import CitiesSection from './components/sections/CitiesSection';
import ContactsSection from './components/sections/ContactsSection';
import { useSoundEngine } from './hooks/useSoundEngine';

const SECTION_COUNT = 7;

export default function App() {
  const canvasRef = useRef<HTMLDivElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number>(0);
  const currentXRef = useRef(0);
  const targetXRef = useRef(0);
  const isDraggingRef = useRef(false);
  const dragStartXRef = useRef(0);
  const dragStartScrollRef = useRef(0);
  const velocityRef = useRef(0);
  const lastDragXRef = useRef(0);
  const lastTimeRef = useRef(0);

  const [introComplete, setIntroComplete] = useState(false);
  const [currentSection, setCurrentSection] = useState(0);
  const [soundEnabled, setSoundEnabled] = useState(() => {
    const stored = localStorage.getItem('katgroup-sound');
    const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);
    return isMobile ? false : stored === 'true';
  });
  const [isMobile, setIsMobile] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  const { setEnabled: setSoundEngineEnabled } = useSoundEngine();

  // Detect mobile
  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth <= 768);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  // Sync sound enabled with engine
  useEffect(() => {
    setSoundEngineEnabled(soundEnabled);
    localStorage.setItem('katgroup-sound', String(soundEnabled));
  }, [soundEnabled, setSoundEngineEnabled]);

  // Horizontal scroll engine (RAF + lerp)
  useEffect(() => {
    if (isMobile) return;

    const getMaxX = () => {
      const vw = window.innerWidth;
      return -(SECTION_COUNT - 1) * vw;
    };

    const clamp = (v: number, min: number, max: number) => Math.min(Math.max(v, min), max);

    const tick = () => {
      const ease = 0.07;
      const diff = targetXRef.current - currentXRef.current;
      if (Math.abs(diff) > 0.1) {
        currentXRef.current += diff * ease;
      } else {
        currentXRef.current = targetXRef.current;
      }

      if (canvasRef.current) {
        canvasRef.current.style.transform = `translateX(${currentXRef.current}px)`;
      }

      // Update section indicator
      const vw = window.innerWidth;
      const secIdx = Math.round(-currentXRef.current / vw);
      setCurrentSection(Math.max(0, Math.min(SECTION_COUNT - 1, secIdx)));

      // Update progress bar
      const maxX = Math.abs(getMaxX());
      const progress = maxX > 0 ? (Math.abs(currentXRef.current) / maxX) * 100 : 0;
      setScrollProgress(Math.min(100, Math.max(0, progress)));

      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);

    // Wheel handler
    const handleWheel = (e: WheelEvent) => {
      e.preventDefault();
      const vw = window.innerWidth;
      const maxX = getMaxX();
      // Normalize trackpad vs mouse wheel
      const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
      targetXRef.current = clamp(targetXRef.current - delta * 1.2, maxX, 0);
    };

    // Drag (mouse)
    const handleMouseDown = (e: MouseEvent) => {
      isDraggingRef.current = true;
      dragStartXRef.current = e.clientX;
      dragStartScrollRef.current = targetXRef.current;
      velocityRef.current = 0;
      lastDragXRef.current = e.clientX;
      lastTimeRef.current = performance.now();
      if (wrapperRef.current) wrapperRef.current.style.cursor = 'grabbing';
    };

    const handleMouseMove = (e: MouseEvent) => {
      if (!isDraggingRef.current) return;
      const maxX = getMaxX();
      const dx = e.clientX - dragStartXRef.current;
      targetXRef.current = clamp(dragStartScrollRef.current + dx, maxX, 0);

      const now = performance.now();
      const dt = now - lastTimeRef.current;
      if (dt > 0) {
        velocityRef.current = (e.clientX - lastDragXRef.current) / dt * 16;
      }
      lastDragXRef.current = e.clientX;
      lastTimeRef.current = now;
    };

    const handleMouseUp = () => {
      if (!isDraggingRef.current) return;
      isDraggingRef.current = false;
      if (wrapperRef.current) wrapperRef.current.style.cursor = 'grab';
      const maxX = getMaxX();
      // Apply inertia
      targetXRef.current = clamp(targetXRef.current + velocityRef.current * 8, maxX, 0);
      velocityRef.current = 0;
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      const maxX = getMaxX();
      const stepVw = window.innerWidth;
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
        e.preventDefault();
        targetXRef.current = clamp(targetXRef.current - stepVw, maxX, 0);
      }
      if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        e.preventDefault();
        targetXRef.current = clamp(targetXRef.current + stepVw, maxX, 0);
      }
    };

    const el = wrapperRef.current;
    el?.addEventListener('wheel', handleWheel, { passive: false });
    el?.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);
    window.addEventListener('keydown', handleKeyDown);

    if (el) el.style.cursor = 'grab';

    return () => {
      cancelAnimationFrame(rafRef.current);
      el?.removeEventListener('wheel', handleWheel);
      el?.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isMobile, introComplete]);

  // Mobile: touch horizontal swipe with inertia
  useEffect(() => {
    if (!isMobile) return;

    let touchStartX = 0;
    let touchStartY = 0;
    let scrollLocked = false;
    let lastTouchX = 0;
    let touchVelocity = 0;
    let lastTouchTime = 0;

    const handleTouchStart = (e: TouchEvent) => {
      touchStartX = e.touches[0].clientX;
      touchStartY = e.touches[0].clientY;
      lastTouchX = touchStartX;
      lastTouchTime = performance.now();
      touchVelocity = 0;
      scrollLocked = false;
    };

    const handleTouchMove = (e: TouchEvent) => {
      const dx = e.touches[0].clientX - touchStartX;
      const dy = e.touches[0].clientY - touchStartY;

      if (!scrollLocked && Math.abs(dy) > Math.abs(dx) + 5) {
        return; // Let vertical scroll happen
      }

      const now = performance.now();
      const dt = now - lastTouchTime;
      if (dt > 0) {
        touchVelocity = (e.touches[0].clientX - lastTouchX) / dt * 10;
      }
      lastTouchX = e.touches[0].clientX;
      lastTouchTime = now;
    };

    document.addEventListener('touchstart', handleTouchStart, { passive: true });
    document.addEventListener('touchmove', handleTouchMove, { passive: true });

    return () => {
      document.removeEventListener('touchstart', handleTouchStart);
      document.removeEventListener('touchmove', handleTouchMove);
    };
  }, [isMobile]);

  const scrollToSection = useCallback((idx: number) => {
    if (isMobile) {
      const panels = document.querySelectorAll('.panel');
      panels[idx]?.scrollIntoView({ behavior: 'smooth' });
    } else {
      const vw = window.innerWidth;
      targetXRef.current = -idx * vw;
    }
  }, [isMobile]);

  const toggleSound = () => {
    setSoundEnabled(prev => !prev);
  };

  const navLabels = ['Hero', 'Калькулятор', 'Что принимаем', 'Сделка', 'FAQ', 'Города', 'Контакты'];

  return (
    <>
      {/* Noise overlay */}
      <div className="noise-overlay" aria-hidden="true" />

      {/* Scroll progress */}
      {!isMobile && (
        <div
          id="scroll-progress"
          aria-hidden="true"
          style={{ width: `${scrollProgress}%` }}
        />
      )}

      {/* Intro */}
      {!introComplete && (
        <IntroOverlay onComplete={() => setIntroComplete(true)} />
      )}

      {/* Nav dots (desktop) */}
      {!isMobile && introComplete && (
        <nav
          style={{
            position: 'fixed',
            right: '1.5rem',
            top: '50%',
            transform: 'translateY(-50%)',
            zIndex: 400,
            display: 'flex',
            flexDirection: 'column',
            gap: '0.75rem',
            alignItems: 'center'
          }}
          aria-label="Навигация по секциям"
        >
          {navLabels.map((label, i) => (
            <button
              key={i}
              className={`nav-dot${currentSection === i ? ' active' : ''}`}
              onClick={() => scrollToSection(i)}
              aria-label={label}
              title={label}
            />
          ))}
        </nav>
      )}

      {/* Logo (top left) */}
      {introComplete && (
        <div style={{
          position: 'fixed',
          top: '1.5rem',
          left: '1.75rem',
          zIndex: 400,
          display: 'flex',
          alignItems: 'center',
          gap: '0.6rem'
        }}>
          {/* Logo placeholder — replace with <img src="/logo.svg" alt="KAT GROUP"> */}
          <div style={{
            width: 32,
            height: 32,
            border: '1px solid rgba(201,168,76,0.5)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
              <circle cx="9" cy="9" r="6" stroke="#c9a84c" strokeWidth="0.8"/>
              <circle cx="9" cy="9" r="3" fill="rgba(201,168,76,0.3)" stroke="#c9a84c" strokeWidth="0.8"/>
            </svg>
          </div>
          <span style={{
            fontFamily: 'Cormorant Garamond, serif',
            fontSize: '0.9375rem',
            fontWeight: 500,
            letterSpacing: '0.15em',
            color: '#f5f0e8'
          }}>
            KAT <span style={{ color: '#c9a84c' }}>GROUP</span>
          </span>
        </div>
      )}

      {/* Top right phone */}
      {introComplete && (
        <a
          href="tel:+79491300013"
          style={{
            position: 'fixed',
            top: '1.5rem',
            right: '4rem',
            zIndex: 400,
            fontSize: '0.75rem',
            letterSpacing: '0.08em',
            color: 'rgba(245,240,232,0.55)',
            textDecoration: 'none',
            display: isMobile ? 'none' : 'block',
            transition: 'color 0.3s ease'
          }}
          onMouseEnter={e => (e.currentTarget.style.color = '#c9a84c')}
          onMouseLeave={e => (e.currentTarget.style.color = 'rgba(245,240,232,0.55)')}
        >
          +7 (949) 130-00-13
        </a>
      )}

      {/* Sound toggle */}
      {introComplete && (
        <button
          id="sound-toggle"
          className={soundEnabled ? 'active' : ''}
          onClick={toggleSound}
          aria-label={`Звук ${soundEnabled ? 'включён' : 'выключен'}`}
          aria-pressed={soundEnabled}
        >
          {soundEnabled ? (
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/>
              <path d="M15.54 8.46a5 5 0 010 7.07"/>
              <path d="M19.07 4.93a10 10 0 010 14.14"/>
            </svg>
          ) : (
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/>
              <line x1="23" y1="9" x2="17" y2="15"/>
              <line x1="17" y1="9" x2="23" y2="15"/>
            </svg>
          )}
          <span>Звук: {soundEnabled ? 'Вкл' : 'Выкл'}</span>
        </button>
      )}

      {/* Scroll hint (desktop) */}
      {!isMobile && introComplete && currentSection === 0 && (
        <div className="scroll-hint" aria-hidden="true">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
            <path d="M5 12h14M12 5l7 7-7 7"/>
          </svg>
          <span>Прокрутите вправо</span>
        </div>
      )}

      {/* Main wrapper */}
      <div
        ref={wrapperRef}
        style={{
          position: 'fixed',
          inset: 0,
          overflow: isMobile ? 'hidden' : 'hidden',
        }}
      >
        {/* Horizontal canvas */}
        <div
          ref={canvasRef}
          id="horizontal-canvas"
          style={{
            width: isMobile ? '100%' : `${SECTION_COUNT * 100}vw`,
          }}
        >
          <HeroSection onScrollToCalc={() => scrollToSection(1)} />
          <CalculatorSection />
          <AcceptSection />
          <HowSection />
          <FaqSection />
          <CitiesSection />
          <ContactsSection />
        </div>
      </div>

      {/* Mobile: override to vertical */}
      {isMobile && (
        <style>{`
          body { overflow-y: auto !important; overflow-x: hidden !important; }
          #root > div > div:last-child { position: static !important; overflow: auto !important; }
          #horizontal-canvas { flex-direction: column !important; transform: none !important; width: 100% !important; }
          .panel { height: auto !important; min-height: 100svh !important; overflow: visible !important; }
        `}</style>
      )}
    </>
  );
}
