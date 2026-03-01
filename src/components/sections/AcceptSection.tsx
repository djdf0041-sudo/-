export default function AcceptSection() {
  const types = [
    {
      icon: (
        <svg width="48" height="48" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" style={{ color: 'rgba(201,168,76,0.6)' }}>
          <ellipse cx="24" cy="30" rx="16" ry="8"/>
          <path d="M8 30V18c0-4.4 7.2-8 16-8s16 3.6 16 8v12"/>
          <path d="M8 24c0 4.4 7.2 8 16 8s16-3.6 16-8"/>
          <path d="M16 20h16M20 16h8"/>
        </svg>
      ),
      title: 'Катализаторы с авто',
      subtitle: 'Автомобильные',
      desc: 'Принимаем катализаторы со всех марок и моделей: Toyota, BMW, Mercedes, Ford, Hyundai, Kia, ВАЗ, ГАЗ и других. Оцениваем на месте.',
      tags: ['Toyota', 'BMW', 'Mercedes', 'Ford', 'Hyundai', 'Kia', 'ВАЗ', 'ГАЗ', 'Renault', 'Opel']
    },
    {
      icon: (
        <svg width="48" height="48" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" style={{ color: 'rgba(201,168,76,0.6)' }}>
          <rect x="6" y="8" width="36" height="32" rx="2"/>
          <path d="M6 16h36M6 24h36M14 8v8M22 8v8M30 8v8M38 8v8M14 24v16M22 24v16M30 24v16M38 24v16"/>
          <circle cx="24" cy="32" r="4" fill="rgba(201,168,76,0.15)"/>
        </svg>
      ),
      title: 'Промышленные катализаторы',
      subtitle: 'Промышленные',
      desc: 'Нефтехимические, химические, газоочистные установки. Катализаторы с содержанием платины, палладия и родия. Оценка по результату анализа.',
      tags: ['Нефтехим', 'Химпром', 'Платина', 'Палладий', 'Родий', 'Газоочистка']
    }
  ];

  return (
    <section className="panel" aria-label="Что принимаем">
      <div style={{
        position: 'absolute',
        inset: 0,
        backgroundImage: `radial-gradient(ellipse at 30% 50%, rgba(201,168,76,0.05) 0%, transparent 60%)`,
        pointerEvents: 'none'
      }} />

      <div style={{
        position: 'relative',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        padding: '3rem 3rem 3rem 3rem'
      }}>
        {/* Header */}
        <div style={{ marginBottom: '3rem' }}>
          <p style={{
            fontSize: '0.6875rem',
            letterSpacing: '0.3em',
            textTransform: 'uppercase',
            color: 'rgba(201,168,76,0.7)',
            marginBottom: '0.75rem'
          }}>03 / Что принимаем</p>
          <h2 style={{
            fontFamily: 'Cormorant Garamond, serif',
            fontSize: 'clamp(2rem, 4vw, 3rem)',
            fontWeight: 300,
            color: '#f5f0e8',
            lineHeight: 1.2
          }}>
            Виды{' '}
            <span className="text-gold-gradient" style={{ fontStyle: 'italic' }}>катализаторов</span>
          </h2>
          <div className="gold-line" style={{ width: 60, marginTop: '1rem' }} />
        </div>

        {/* Cards */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(2, 1fr)',
          gap: '1.5rem',
          maxWidth: 780
        }}>
          {types.map((type) => (
            <div
              key={type.title}
              style={{
                border: '1px solid rgba(201,168,76,0.15)',
                padding: '2rem',
                background: 'rgba(255,255,255,0.02)',
                position: 'relative',
                overflow: 'hidden',
                transition: 'border-color 0.3s ease'
              }}
              onMouseEnter={e => {
                (e.currentTarget as HTMLDivElement).style.borderColor = 'rgba(201,168,76,0.35)';
              }}
              onMouseLeave={e => {
                (e.currentTarget as HTMLDivElement).style.borderColor = 'rgba(201,168,76,0.15)';
              }}
            >
              <div style={{
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                height: 1,
                background: 'linear-gradient(90deg, transparent, rgba(201,168,76,0.3), transparent)'
              }} />

              <div style={{ marginBottom: '1.25rem' }}>
                {type.icon}
              </div>

              <p style={{
                fontSize: '0.6875rem',
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                color: 'rgba(201,168,76,0.5)',
                marginBottom: '0.5rem'
              }}>
                {type.subtitle}
              </p>

              <h3 style={{
                fontFamily: 'Cormorant Garamond, serif',
                fontSize: '1.5rem',
                fontWeight: 400,
                color: '#f5f0e8',
                marginBottom: '0.75rem',
                lineHeight: 1.2
              }}>
                {type.title}
              </h3>

              <p style={{
                fontSize: '0.8125rem',
                color: 'rgba(245,240,232,0.45)',
                lineHeight: 1.7,
                fontWeight: 300,
                marginBottom: '1.25rem'
              }}>
                {type.desc}
              </p>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.375rem' }}>
                {type.tags.map(tag => (
                  <span key={tag} style={{
                    display: 'inline-block',
                    padding: '0.2rem 0.6rem',
                    border: '1px solid rgba(201,168,76,0.2)',
                    fontSize: '0.625rem',
                    letterSpacing: '0.05em',
                    color: 'rgba(245,240,232,0.4)',
                    textTransform: 'uppercase'
                  }}>
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Bottom note */}
        <div style={{
          marginTop: '2rem',
          padding: '1rem 1.25rem',
          border: '1px solid rgba(201,168,76,0.1)',
          background: 'rgba(201,168,76,0.03)',
          maxWidth: 780,
          display: 'flex',
          alignItems: 'center',
          gap: '0.75rem'
        }}>
          <div style={{ width: 4, height: 4, background: 'rgba(201,168,76,0.7)', borderRadius: '50%', flexShrink: 0 }} />
          <p style={{ fontSize: '0.8125rem', color: 'rgba(245,240,232,0.4)', lineHeight: 1.6, fontWeight: 300 }}>
            Принимаем катализаторы в любом состоянии: б/у, после ДТП, повреждённые.
            Точная оценка — после проверки состава металлов.
          </p>
        </div>
      </div>
    </section>
  );
}
