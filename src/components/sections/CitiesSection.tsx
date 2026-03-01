const cities = [
  'Донецк', 'Макеевка', 'Горловка', 'Мариуполь', 'Енакиево',
  'Харцызск', 'Торез', 'Снежное', 'Шахтёрск', 'Иловайск',
  'Дебальцево', 'Докучаевск', 'Углегорск', 'Кировское', 'Советск',
  'Волноваха', 'Новоазовск', 'Тельманово', 'Старобешево', 'Амвросиевка'
];

export default function CitiesSection() {
  return (
    <section className="panel" aria-label="Города ДНР">
      <div style={{
        position: 'absolute',
        inset: 0,
        background: 'linear-gradient(135deg, #0a0a0a 0%, #0f0f0f 100%)',
        backgroundImage: `
          linear-gradient(rgba(201,168,76,0.03) 1px, transparent 1px),
          linear-gradient(90deg, rgba(201,168,76,0.03) 1px, transparent 1px)
        `,
        backgroundSize: '60px 60px',
        pointerEvents: 'none'
      }} />
      <div style={{
        position: 'absolute',
        inset: 0,
        backgroundImage: `radial-gradient(ellipse at 50% 50%, rgba(201,168,76,0.06) 0%, transparent 65%)`,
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
        <div style={{ marginBottom: '2.5rem' }}>
          <p style={{
            fontSize: '0.6875rem',
            letterSpacing: '0.3em',
            textTransform: 'uppercase',
            color: 'rgba(201,168,76,0.7)',
            marginBottom: '0.75rem'
          }}>06 / География</p>
          <h2 style={{
            fontFamily: 'Cormorant Garamond, serif',
            fontSize: 'clamp(2rem, 4vw, 3rem)',
            fontWeight: 300,
            color: '#f5f0e8',
            lineHeight: 1.2
          }}>
            Работаем по всему{' '}
            <span className="text-gold-gradient" style={{ fontStyle: 'italic' }}>ДНР</span>
          </h2>
          <div className="gold-line" style={{ width: 60, marginTop: '1rem' }} />
          <p style={{
            marginTop: '1rem',
            fontSize: '0.8125rem',
            color: 'rgba(245,240,232,0.4)',
            fontWeight: 300,
            maxWidth: 480,
            lineHeight: 1.7
          }}>
            Принимаем катализаторы из любого города и района ДНР.
            Основная точка — <span style={{ color: 'rgba(201,168,76,0.7)' }}>Макеевка, авторынок «Скиф»</span>.
          </p>
        </div>

        {/* Cities grid */}
        <div style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: '0.5rem',
          maxWidth: 680
        }}>
          {cities.map((city) => (
            <span key={city} className="city-tag">
              {city}
            </span>
          ))}
          <span style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.375rem',
            padding: '0.375rem 0.875rem',
            border: '1px solid rgba(201,168,76,0.3)',
            fontSize: '0.8125rem',
            letterSpacing: '0.05em',
            color: 'rgba(201,168,76,0.6)',
            background: 'rgba(201,168,76,0.04)'
          }}>
            <span>и другие города ДНР</span>
            <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
              <path d="M5 1a4 4 0 100 8A4 4 0 005 1zm0 1.5a.5.5 0 110 1 .5.5 0 010-1zm0 2h.5v3H5V5z" fill="currentColor"/>
            </svg>
          </span>
        </div>

        {/* Stat row */}
        <div style={{
          marginTop: '3rem',
          display: 'flex',
          gap: '3rem',
          paddingTop: '2rem',
          borderTop: '1px solid rgba(201,168,76,0.1)'
        }}>
          {[
            { num: '20+', label: 'Городов ДНР' },
            { num: '5+', label: 'Лет на рынке' },
            { num: '100%', label: 'Честная цена' }
          ].map(item => (
            <div key={item.label}>
              <p style={{
                fontFamily: 'Cormorant Garamond, serif',
                fontSize: '2rem',
                fontWeight: 400,
                color: '#c9a84c',
                lineHeight: 1
              }}>
                {item.num}
              </p>
              <p style={{
                fontSize: '0.6875rem',
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                color: 'rgba(245,240,232,0.35)',
                marginTop: '0.4rem'
              }}>
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
