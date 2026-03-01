export default function HowSection() {
  const steps = [
    {
      num: '01',
      title: 'Оценка онлайн',
      desc: 'Заполните калькулятор или напишите нам в Telegram. Мы дадим предварительную оценку по параметрам вашего авто.'
    },
    {
      num: '02',
      title: 'Связь с менеджером',
      desc: 'Менеджер уточнит детали, ответит на вопросы и согласует удобный для вас формат.'
    },
    {
      num: '03',
      title: 'Проверка катализатора',
      desc: 'Точная оценка после визуального осмотра и диагностики. Никаких скрытых условий.'
    },
    {
      num: '04',
      title: 'Согласование цены',
      desc: 'Называем финальную цену. Честно и прозрачно. Торга нет — цена честная с первого раза.'
    },
    {
      num: '05',
      title: 'Оплата',
      desc: 'Мгновенная оплата после сделки. Наличные или перевод — как удобно вам.'
    }
  ];

  return (
    <section className="panel" aria-label="Как проходит сделка">
      <div style={{
        position: 'absolute',
        inset: 0,
        background: 'linear-gradient(180deg, #0a0a0a 0%, #111 50%, #0a0a0a 100%)',
        backgroundImage: `linear-gradient(rgba(201,168,76,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(201,168,76,0.03) 1px, transparent 1px)`,
        backgroundSize: '60px 60px',
        pointerEvents: 'none'
      }} />

      <div style={{
        position: 'relative',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        padding: '3rem'
      }}>
        {/* Header */}
        <div style={{ marginBottom: '3rem' }}>
          <p style={{
            fontSize: '0.6875rem',
            letterSpacing: '0.3em',
            textTransform: 'uppercase',
            color: 'rgba(201,168,76,0.7)',
            marginBottom: '0.75rem'
          }}>04 / Процесс</p>
          <h2 style={{
            fontFamily: 'Cormorant Garamond, serif',
            fontSize: 'clamp(2rem, 4vw, 3rem)',
            fontWeight: 300,
            color: '#f5f0e8',
            lineHeight: 1.2
          }}>
            Как проходит{' '}
            <span className="text-gold-gradient" style={{ fontStyle: 'italic' }}>сделка</span>
          </h2>
          <div className="gold-line" style={{ width: 60, marginTop: '1rem' }} />
        </div>

        {/* Steps */}
        <div style={{ maxWidth: 700 }}>
          {steps.map((step, i) => (
            <div
              key={step.num}
              style={{
                display: 'flex',
                gap: '1.5rem',
                marginBottom: i < steps.length - 1 ? '0' : '0',
                alignItems: 'flex-start'
              }}
            >
              {/* Left: number + connector */}
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flexShrink: 0 }}>
                <div style={{
                  width: 40,
                  height: 40,
                  border: '1px solid rgba(201,168,76,0.35)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0
                }}>
                  <span style={{
                    fontFamily: 'Cormorant Garamond, serif',
                    fontSize: '0.875rem',
                    color: 'rgba(201,168,76,0.8)',
                    letterSpacing: '0.05em'
                  }}>
                    {step.num}
                  </span>
                </div>
                {i < steps.length - 1 && (
                  <div style={{
                    width: 1,
                    flex: 1,
                    minHeight: 36,
                    background: 'linear-gradient(180deg, rgba(201,168,76,0.3), rgba(201,168,76,0.05))'
                  }} />
                )}
              </div>

              {/* Right: content */}
              <div style={{ paddingBottom: i < steps.length - 1 ? '1.5rem' : 0 }}>
                <h3 style={{
                  fontFamily: 'Inter, sans-serif',
                  fontSize: '0.9375rem',
                  fontWeight: 500,
                  color: '#f5f0e8',
                  marginBottom: '0.375rem',
                  letterSpacing: '0.02em',
                  marginTop: '0.6rem'
                }}>
                  {step.title}
                </h3>
                <p style={{
                  fontSize: '0.8125rem',
                  color: 'rgba(245,240,232,0.4)',
                  lineHeight: 1.7,
                  fontWeight: 300
                }}>
                  {step.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div style={{ marginTop: '2.5rem' }}>
          <a
            href="https://t.me/+79491300013"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
            style={{ textDecoration: 'none' }}
          >
            <span>Написать в Telegram</span>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" style={{ position: 'relative', zIndex: 1 }}>
              <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.562 8.248l-2.04 9.613c-.148.658-.537.818-1.086.51l-3-2.21-1.447 1.394c-.16.16-.295.295-.604.295l.213-3.053 5.56-5.023c.242-.213-.054-.333-.373-.12l-6.871 4.326-2.962-.924c-.643-.204-.657-.643.136-.953l11.57-4.461c.537-.194 1.006.13.904.606z"/>
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
