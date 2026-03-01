import { useState } from 'react';

const faqs = [
  {
    q: 'Как происходит оценка катализатора?',
    a: 'Оценка проходит в несколько этапов: предварительный расчёт по параметрам авто, затем осмотр катализатора. Итоговая цена формируется после проверки содержания платиновых металлов.'
  },
  {
    q: 'Нужно ли снимать катализатор перед продажей?',
    a: 'Нет, предварительную оценку мы можем провести и без снятия. Однако для финального расчёта потребуется демонтаж. По договорённости можем помочь с этим на месте.'
  },
  {
    q: 'В каком состоянии принимаете катализаторы?',
    a: 'Принимаем в любом состоянии: рабочие, б/у, после аварии, оплавленные, разбитые. Главное — наличие платиноидной подложки.'
  },
  {
    q: 'Как быстро я получу деньги?',
    a: 'Оплата — сразу после согласования итоговой цены. Наличные или перевод на карту по вашему выбору.'
  },
  {
    q: 'Работаете ли вы во всех городах ДНР?',
    a: 'Да, принимаем катализаторы со всего ДНР. Основная точка — Макеевка, авторынок «Скиф». Уточните детали у менеджера в Telegram.'
  },
  {
    q: 'Какие марки авто принимаете?',
    a: 'Любые: Toyota, Honda, BMW, Mercedes, Audi, Volkswagen, Ford, Hyundai, Kia, Renault, Lada, ГАЗ, КАМАЗ и другие. Принимаем катализаторы со всех легковых и грузовых авто.'
  },
  {
    q: 'Можно ли получить оценку онлайн?',
    a: 'Да! Используйте наш калькулятор на сайте или напишите в Telegram @katgroups. Предварительную цену дадим без вашего присутствия.'
  }
];

export default function FaqSection() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section className="panel" aria-label="Часто задаваемые вопросы">
      <div style={{
        position: 'absolute',
        inset: 0,
        backgroundImage: `radial-gradient(ellipse at 70% 50%, rgba(201,168,76,0.04) 0%, transparent 60%)`,
        pointerEvents: 'none'
      }} />

      <div style={{
        position: 'relative',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        padding: '3rem',
        overflowY: 'auto'
      }}>
        {/* Header */}
        <div style={{ marginBottom: '2.5rem' }}>
          <p style={{
            fontSize: '0.6875rem',
            letterSpacing: '0.3em',
            textTransform: 'uppercase',
            color: 'rgba(201,168,76,0.7)',
            marginBottom: '0.75rem'
          }}>05 / FAQ</p>
          <h2 style={{
            fontFamily: 'Cormorant Garamond, serif',
            fontSize: 'clamp(2rem, 4vw, 3rem)',
            fontWeight: 300,
            color: '#f5f0e8',
            lineHeight: 1.2
          }}>
            Частые{' '}
            <span className="text-gold-gradient" style={{ fontStyle: 'italic' }}>вопросы</span>
          </h2>
          <div className="gold-line" style={{ width: 60, marginTop: '1rem' }} />
        </div>

        {/* Accordion */}
        <div style={{ maxWidth: 620 }} role="list">
          {faqs.map((faq, i) => (
            <div
              key={i}
              className="faq-item"
              role="listitem"
            >
              <button
                onClick={() => setOpen(open === i ? null : i)}
                style={{
                  width: '100%',
                  background: 'none',
                  border: 'none',
                  padding: '1.125rem 0',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'flex-start',
                  cursor: 'pointer',
                  textAlign: 'left',
                  gap: '1rem'
                }}
                aria-expanded={open === i}
              >
                <span style={{
                  fontFamily: 'Inter, sans-serif',
                  fontSize: '0.9375rem',
                  fontWeight: 400,
                  color: open === i ? '#e8c97a' : '#f5f0e8',
                  lineHeight: 1.5,
                  transition: 'color 0.3s ease'
                }}>
                  {faq.q}
                </span>
                <div style={{
                  flexShrink: 0,
                  width: 22,
                  height: 22,
                  border: '1px solid rgba(201,168,76,0.3)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginTop: '0.1rem',
                  transition: 'all 0.3s ease',
                  background: open === i ? 'rgba(201,168,76,0.1)' : 'transparent'
                }}>
                  <svg
                    width="10"
                    height="10"
                    viewBox="0 0 10 10"
                    fill="none"
                    style={{
                      transform: open === i ? 'rotate(45deg)' : 'rotate(0deg)',
                      transition: 'transform 0.3s ease',
                      color: 'rgba(201,168,76,0.7)'
                    }}
                  >
                    <path d="M5 1v8M1 5h8" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
                  </svg>
                </div>
              </button>

              <div className={`faq-answer${open === i ? ' open' : ''}`}>
                <p style={{
                  fontSize: '0.8125rem',
                  color: 'rgba(245,240,232,0.45)',
                  lineHeight: 1.8,
                  fontWeight: 300,
                  paddingBottom: '1.125rem',
                  paddingRight: '2rem'
                }}>
                  {faq.a}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
