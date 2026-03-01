export default function ContactsSection() {

  return (
    <section className="panel" aria-label="Контакты">
      <div style={{
        position: 'absolute',
        inset: 0,
        background: 'linear-gradient(135deg, #0a0a0a 0%, #111 100%)',
        pointerEvents: 'none'
      }} />

      {/* Decorative vertical line */}
      <div style={{
        position: 'absolute',
        left: '50%',
        top: '10%',
        bottom: '10%',
        width: 1,
        background: 'linear-gradient(180deg, transparent, rgba(201,168,76,0.12), transparent)',
        pointerEvents: 'none'
      }} />

      <div style={{
        position: 'relative',
        height: '100%',
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        alignItems: 'center'
      }}>
        {/* Left */}
        <div style={{ padding: '3rem' }}>
          <p style={{
            fontSize: '0.6875rem',
            letterSpacing: '0.3em',
            textTransform: 'uppercase',
            color: 'rgba(201,168,76,0.7)',
            marginBottom: '0.75rem'
          }}>07 / Контакты</p>

          <h2 style={{
            fontFamily: 'Cormorant Garamond, serif',
            fontSize: 'clamp(2rem, 4vw, 3.2rem)',
            fontWeight: 300,
            color: '#f5f0e8',
            lineHeight: 1.1,
            marginBottom: '0.5rem'
          }}>
            Свяжитесь{' '}
            <span className="text-gold-gradient" style={{ fontStyle: 'italic' }}>с нами</span>
          </h2>

          <div className="gold-line" style={{ width: 60, marginBottom: '2rem' }} />

          <p style={{
            fontSize: '0.8125rem',
            color: 'rgba(245,240,232,0.4)',
            lineHeight: 1.7,
            fontWeight: 300,
            marginBottom: '2.5rem',
            maxWidth: 380
          }}>
            Готовы оценить ваш катализатор прямо сейчас.
            Напишите или позвоните — ответим быстро.
          </p>

          {/* Contact items */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            {/* Phone */}
            <div>
              <p style={{
                fontSize: '0.625rem',
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                color: 'rgba(201,168,76,0.5)',
                marginBottom: '0.5rem'
              }}>Телефон</p>
              <a
                href="tel:+79491300013"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.75rem',
                  textDecoration: 'none'
                }}
              >
                <div style={{
                  width: 36,
                  height: 36,
                  border: '1px solid rgba(201,168,76,0.25)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="rgba(201,168,76,0.7)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.53 7.18 19.79 19.79 0 01.47 4.55 2 2 0 012.44 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.91 9.91a16 16 0 006.72 6.72l.78-.78a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/>
                  </svg>
                </div>
                <span style={{
                  fontFamily: 'Cormorant Garamond, serif',
                  fontSize: '1.5rem',
                  fontWeight: 400,
                  color: '#f5f0e8',
                  letterSpacing: '0.02em'
                }}>
                  +7 (949) 130-00-13
                </span>
              </a>
            </div>

            {/* Telegram */}
            <div>
              <p style={{
                fontSize: '0.625rem',
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                color: 'rgba(201,168,76,0.5)',
                marginBottom: '0.5rem'
              }}>Telegram</p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <a
                  href="https://t.me/+79491300013"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.75rem',
                    textDecoration: 'none'
                  }}
                >
                  <div style={{
                    width: 36,
                    height: 36,
                    border: '1px solid rgba(201,168,76,0.25)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="rgba(201,168,76,0.7)">
                      <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.562 8.248l-2.04 9.613c-.148.658-.537.818-1.086.51l-3-2.21-1.447 1.394c-.16.16-.295.295-.604.295l.213-3.053 5.56-5.023c.242-.213-.054-.333-.373-.12l-6.871 4.326-2.962-.924c-.643-.204-.657-.643.136-.953l11.57-4.461c.537-.194 1.006.13.904.606z"/>
                    </svg>
                  </div>
                  <span style={{
                    fontFamily: 'Cormorant Garamond, serif',
                    fontSize: '1.5rem',
                    fontWeight: 400,
                    color: '#f5f0e8'
                  }}>
                    Написать в Telegram
                  </span>
                </a>

                <a
                  href="https://t.me/katgroups"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    textDecoration: 'none',
                    marginLeft: '3rem'
                  }}
                >
                  <span style={{
                    fontSize: '0.8125rem',
                    color: 'rgba(201,168,76,0.6)',
                    letterSpacing: '0.03em'
                  }}>
                    @katgroups — группа Telegram
                  </span>
                </a>
              </div>
            </div>

            {/* Location */}
            <div>
              <p style={{
                fontSize: '0.625rem',
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                color: 'rgba(201,168,76,0.5)',
                marginBottom: '0.5rem'
              }}>Локация</p>
              <div style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.75rem'
              }}>
                <div style={{
                  width: 36,
                  height: 36,
                  border: '1px solid rgba(201,168,76,0.25)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0
                }}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="rgba(201,168,76,0.7)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0118 0z"/>
                    <circle cx="12" cy="10" r="3"/>
                  </svg>
                </div>
                <div>
                  <p style={{
                    fontSize: '0.9375rem',
                    color: '#f5f0e8',
                    fontWeight: 400
                  }}>
                    Макеевка, авторынок «Скиф»
                  </p>
                  <p style={{
                    fontSize: '0.75rem',
                    color: 'rgba(245,240,232,0.35)',
                    marginTop: '0.2rem'
                  }}>
                    ДНР
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right */}
        <div style={{
          padding: '3rem',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          gap: '1rem'
        }}>
          {/* Big CTA */}
          <div style={{
            border: '1px solid rgba(201,168,76,0.2)',
            padding: '2.5rem',
            background: 'rgba(201,168,76,0.03)',
            position: 'relative',
            overflow: 'hidden'
          }}>
            <div style={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              height: 1,
              background: 'linear-gradient(90deg, transparent, rgba(201,168,76,0.4), transparent)'
            }} />
            <div style={{
              position: 'absolute',
              bottom: 0,
              left: 0,
              right: 0,
              height: 1,
              background: 'linear-gradient(90deg, transparent, rgba(201,168,76,0.15), transparent)'
            }} />

            <p style={{
              fontFamily: 'Cormorant Garamond, serif',
              fontSize: 'clamp(1.3rem, 2.5vw, 1.8rem)',
              fontWeight: 300,
              color: '#f5f0e8',
              lineHeight: 1.4,
              marginBottom: '1.5rem'
            }}>
              Готовы оценить<br />
              <span className="text-gold-gradient">прямо сейчас?</span>
            </p>

            <p style={{
              fontSize: '0.8125rem',
              color: 'rgba(245,240,232,0.4)',
              lineHeight: 1.7,
              marginBottom: '2rem',
              fontWeight: 300
            }}>
              Напишите нам — и мы свяжемся в течение нескольких минут.
              Быстро, честно, без лишних вопросов.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <a
                href="https://t.me/+79491300013"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
                style={{ textDecoration: 'none', justifyContent: 'center' }}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" style={{ position: 'relative', zIndex: 1 }}>
                  <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.562 8.248l-2.04 9.613c-.148.658-.537.818-1.086.51l-3-2.21-1.447 1.394c-.16.16-.295.295-.604.295l.213-3.053 5.56-5.023c.242-.213-.054-.333-.373-.12l-6.871 4.326-2.962-.924c-.643-.204-.657-.643.136-.953l11.57-4.461c.537-.194 1.006.13.904.606z"/>
                </svg>
                <span>Перейти в Telegram</span>
              </a>

              <a
                href="tel:+79491300013"
                className="btn-outline"
                style={{ textDecoration: 'none', justifyContent: 'center' }}
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.53 7.18 19.79 19.79 0 01.47 4.55 2 2 0 012.44 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.91 9.91a16 16 0 006.72 6.72l.78-.78a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/>
                </svg>
                Позвонить
              </a>
            </div>
          </div>

          {/* Footer note */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            paddingTop: '1rem',
            borderTop: '1px solid rgba(255,255,255,0.05)'
          }}>
            <p style={{
              fontSize: '0.6875rem',
              color: 'rgba(245,240,232,0.25)',
              letterSpacing: '0.05em'
            }}>
              © {new Date().getFullYear()} KAT GROUP
            </p>
            <p style={{
              fontSize: '0.6875rem',
              color: 'rgba(245,240,232,0.2)',
              letterSpacing: '0.05em'
            }}>
              Макеевка · ДНР
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
