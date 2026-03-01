import { useState, useCallback } from 'react';

interface FormData {
  brand: string;
  model: string;
  year: string;
  engine: string;
  type: 'auto' | 'industrial' | '';
}

interface CalcResult {
  min: number;
  max: number;
  level: 'low' | 'medium' | 'high';
  message: string;
}

function calculateEstimate(form: FormData): CalcResult {
  const year = parseInt(form.year, 10) || 2010;
  const engine = parseFloat(form.engine) || 1.6;
  const isIndustrial = form.type === 'industrial';

  // Base values in RUB
  let baseMin = isIndustrial ? 8000 : 2500;
  let baseMax = isIndustrial ? 25000 : 8000;

  // Year coefficient (newer = better platinum group content)
  const currentYear = new Date().getFullYear();
  const age = currentYear - year;
  const yearCoeff = age < 5 ? 1.3 : age < 10 ? 1.15 : age < 15 ? 1.0 : 0.85;

  // Engine coefficient
  const engineCoeff = engine >= 3.0 ? 1.5 : engine >= 2.0 ? 1.25 : engine >= 1.6 ? 1.0 : 0.8;

  baseMin = Math.round(baseMin * yearCoeff * engineCoeff / 100) * 100;
  baseMax = Math.round(baseMax * yearCoeff * engineCoeff / 100) * 100;

  let level: 'low' | 'medium' | 'high' = 'medium';
  if (baseMax < 5000) level = 'low';
  else if (baseMax >= 15000) level = 'high';

  const messages = {
    low: 'Стандартная оценка. Точная стоимость — после диагностики.',
    medium: 'Хорошая оценка. Уточним цену при встрече.',
    high: 'Высокая оценка. Приоритетная обработка.'
  };

  return { min: baseMin, max: baseMax, level, message: messages[level] };
}

function formatNumber(n: number): string {
  return n.toLocaleString('ru-RU');
}

function buildMessage(form: FormData, result: CalcResult): string {
  const typeLabel = form.type === 'industrial' ? 'Промышленный катализатор' : 'Катализатор с авто';
  return `Здравствуйте! Хочу оценить катализатор:
Марка: ${form.brand}
Модель: ${form.model}
Год: ${form.year}
Объём: ${form.engine} л
Тип: ${typeLabel}
Примерная оценка на сайте: от ${formatNumber(result.min)} до ${formatNumber(result.max)} ₽`;
}

export default function CalculatorSection() {
  const [form, setForm] = useState<FormData>({
    brand: '',
    model: '',
    year: '',
    engine: '',
    type: ''
  });
  const [result, setResult] = useState<CalcResult | null>(null);
  const [copied, setCopied] = useState(false);
  const [errors, setErrors] = useState<Partial<Record<keyof FormData, string>>>({});

  const validate = () => {
    const e: typeof errors = {};
    if (!form.brand.trim()) e.brand = 'Укажите марку';
    if (!form.model.trim()) e.model = 'Укажите модель';
    if (!form.year || isNaN(Number(form.year)) || Number(form.year) < 1980 || Number(form.year) > new Date().getFullYear()) {
      e.year = 'Укажите корректный год';
    }
    if (!form.engine || isNaN(Number(form.engine))) e.engine = 'Укажите объём';
    if (!form.type) e.type = 'Выберите тип';
    return e;
  };

  const handleSubmit = useCallback((e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    setErrors({});
    setResult(calculateEstimate(form));
    setCopied(false);
  }, [form]);

  const handleCopy = useCallback(() => {
    if (!result) return;
    navigator.clipboard.writeText(buildMessage(form, result)).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    });
  }, [form, result]);

  const tgUrl = result
    ? `https://t.me/+79491300013?text=${encodeURIComponent(buildMessage(form, result))}`
    : 'https://t.me/+79491300013';

  const levelColors = {
    low: '#a07830',
    medium: '#c9a84c',
    high: '#e8c97a'
  };

  const levelLabels = {
    low: 'Стандартная',
    medium: 'Средняя',
    high: 'Высокая'
  };

  return (
    <section className="panel" aria-label="Калькулятор оценки">
      {/* BG */}
      <div style={{
        position: 'absolute',
        inset: 0,
        background: 'linear-gradient(135deg, #0a0a0a 0%, #111111 50%, #0a0a0a 100%)',
        pointerEvents: 'none'
      }} />
      <div style={{
        position: 'absolute',
        right: 0,
        top: 0,
        bottom: 0,
        width: 1,
        background: 'linear-gradient(180deg, transparent, rgba(201,168,76,0.15), transparent)',
        pointerEvents: 'none'
      }} />

      <div style={{
        position: 'relative',
        height: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '2rem',
        overflowY: 'auto'
      }}>
        <div style={{ width: '100%', maxWidth: 560 }}>
          {/* Header */}
          <div style={{ marginBottom: '2rem' }}>
            <p style={{
              fontSize: '0.6875rem',
              letterSpacing: '0.3em',
              textTransform: 'uppercase',
              color: 'rgba(201,168,76,0.7)',
              marginBottom: '0.75rem'
            }}>02 / Оценка</p>
            <h2 style={{
              fontFamily: 'Cormorant Garamond, serif',
              fontSize: 'clamp(1.8rem, 3.5vw, 2.8rem)',
              fontWeight: 300,
              color: '#f5f0e8',
              lineHeight: 1.2,
              marginBottom: '0.5rem'
            }}>
              Рассчитать{' '}
              <span className="text-gold-gradient" style={{ fontStyle: 'italic' }}>стоимость</span>
            </h2>
            <div className="gold-line" style={{ width: 60, marginBottom: '0.75rem' }} />
            <p style={{
              fontSize: '0.8125rem',
              color: 'rgba(245,240,232,0.4)',
              lineHeight: 1.6,
              fontWeight: 300
            }}>
              Примерная оценка на основе параметров вашего авто.
              Точная цена — при контакте с нами.
            </p>
          </div>

          {!result ? (
            <form onSubmit={handleSubmit} noValidate>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem', marginBottom: '0.75rem' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.6875rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'rgba(201,168,76,0.6)', marginBottom: '0.4rem' }}>
                    Марка *
                  </label>
                  <input
                    className="kat-input"
                    placeholder="Toyota"
                    value={form.brand}
                    onChange={e => setForm(f => ({ ...f, brand: e.target.value }))}
                    aria-required="true"
                  />
                  {errors.brand && <p style={{ fontSize: '0.6875rem', color: '#e87a7a', marginTop: '0.25rem' }}>{errors.brand}</p>}
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '0.6875rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'rgba(201,168,76,0.6)', marginBottom: '0.4rem' }}>
                    Модель *
                  </label>
                  <input
                    className="kat-input"
                    placeholder="Camry"
                    value={form.model}
                    onChange={e => setForm(f => ({ ...f, model: e.target.value }))}
                    aria-required="true"
                  />
                  {errors.model && <p style={{ fontSize: '0.6875rem', color: '#e87a7a', marginTop: '0.25rem' }}>{errors.model}</p>}
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem', marginBottom: '0.75rem' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.6875rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'rgba(201,168,76,0.6)', marginBottom: '0.4rem' }}>
                    Год выпуска *
                  </label>
                  <input
                    className="kat-input"
                    placeholder="2015"
                    type="number"
                    min="1980"
                    max={new Date().getFullYear()}
                    value={form.year}
                    onChange={e => setForm(f => ({ ...f, year: e.target.value }))}
                    aria-required="true"
                  />
                  {errors.year && <p style={{ fontSize: '0.6875rem', color: '#e87a7a', marginTop: '0.25rem' }}>{errors.year}</p>}
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '0.6875rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'rgba(201,168,76,0.6)', marginBottom: '0.4rem' }}>
                    Объём двигателя (л) *
                  </label>
                  <input
                    className="kat-input"
                    placeholder="2.0"
                    type="number"
                    step="0.1"
                    min="0.5"
                    max="12"
                    value={form.engine}
                    onChange={e => setForm(f => ({ ...f, engine: e.target.value }))}
                    aria-required="true"
                  />
                  {errors.engine && <p style={{ fontSize: '0.6875rem', color: '#e87a7a', marginTop: '0.25rem' }}>{errors.engine}</p>}
                </div>
              </div>

              <div style={{ marginBottom: '1.5rem' }}>
                <label style={{ display: 'block', fontSize: '0.6875rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'rgba(201,168,76,0.6)', marginBottom: '0.4rem' }}>
                  Тип катализатора *
                </label>
                <div style={{ position: 'relative' }}>
                  <select
                    className="kat-select"
                    value={form.type}
                    onChange={e => setForm(f => ({ ...f, type: e.target.value as FormData['type'] }))}
                    aria-required="true"
                  >
                    <option value="">— Выберите тип —</option>
                    <option value="auto">Катализатор с авто</option>
                    <option value="industrial">Промышленный катализатор</option>
                  </select>
                  <div style={{
                    position: 'absolute',
                    right: '1rem',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    pointerEvents: 'none',
                    color: 'rgba(201,168,76,0.5)'
                  }}>
                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                      <path d="M2 4l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                    </svg>
                  </div>
                </div>
                {errors.type && <p style={{ fontSize: '0.6875rem', color: '#e87a7a', marginTop: '0.25rem' }}>{errors.type}</p>}
              </div>

              <button type="submit" className="btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
                <span>Рассчитать стоимость</span>
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" style={{ position: 'relative', zIndex: 1 }}>
                  <path d="M1 7h12M7 1l6 6-6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
            </form>
          ) : (
            <div>
              {/* Result card */}
              <div style={{
                border: `1px solid ${levelColors[result.level]}`,
                padding: '1.5rem',
                marginBottom: '1rem',
                background: 'rgba(201,168,76,0.04)',
                position: 'relative',
                overflow: 'hidden'
              }}>
                <div style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  right: 0,
                  height: 2,
                  background: `linear-gradient(90deg, transparent, ${levelColors[result.level]}, transparent)`
                }} />
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                  <div>
                    <p style={{ fontSize: '0.6875rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'rgba(245,240,232,0.4)', marginBottom: '0.25rem' }}>
                      Примерная оценка
                    </p>
                    <p style={{
                      fontFamily: 'Cormorant Garamond, serif',
                      fontSize: 'clamp(1.5rem, 3vw, 2.2rem)',
                      fontWeight: 400,
                      color: levelColors[result.level]
                    }}>
                      {formatNumber(result.min)} — {formatNumber(result.max)} ₽
                    </p>
                  </div>
                  <div style={{
                    padding: '0.25rem 0.75rem',
                    border: `1px solid ${levelColors[result.level]}`,
                    fontSize: '0.625rem',
                    letterSpacing: '0.15em',
                    textTransform: 'uppercase',
                    color: levelColors[result.level]
                  }}>
                    {levelLabels[result.level]}
                  </div>
                </div>
                <p style={{ fontSize: '0.8125rem', color: 'rgba(245,240,232,0.45)', lineHeight: 1.6 }}>
                  {result.message}
                </p>
                <div style={{
                  marginTop: '1rem',
                  paddingTop: '1rem',
                  borderTop: '1px solid rgba(255,255,255,0.05)',
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: '1rem',
                  fontSize: '0.75rem',
                  color: 'rgba(245,240,232,0.35)'
                }}>
                  <span>{form.brand} {form.model} · {form.year}</span>
                  <span>{form.engine} л · {form.type === 'industrial' ? 'Промышленный' : 'Авто катализатор'}</span>
                </div>
              </div>

              {/* CTA buttons */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                <a
                  href={tgUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                  style={{ justifyContent: 'center', textDecoration: 'none' }}
                  onClick={() => {
                    // Fallback: open group after delay if personal doesn't work
                    setTimeout(() => {
                      window.open('https://t.me/katgroups', '_blank');
                    }, 1500);
                  }}
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" style={{ position: 'relative', zIndex: 1 }}>
                    <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.562 8.248l-2.04 9.613c-.148.658-.537.818-1.086.51l-3-2.21-1.447 1.394c-.16.16-.295.295-.604.295l.213-3.053 5.56-5.023c.242-.213-.054-.333-.373-.12l-6.871 4.326-2.962-.924c-.643-.204-.657-.643.136-.953l11.57-4.461c.537-.194 1.006.13.904.606z"/>
                  </svg>
                  <span>Открыть Telegram</span>
                </a>

                <button
                  onClick={handleCopy}
                  className="btn-outline"
                  style={{ justifyContent: 'center' }}
                  aria-live="polite"
                >
                  {copied ? (
                    <>
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="20 6 9 17 4 12"/>
                      </svg>
                      Скопировано!
                    </>
                  ) : (
                    <>
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                        <rect x="9" y="9" width="13" height="13" rx="2" ry="2"/>
                        <path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1"/>
                      </svg>
                      Скопировать сообщение
                    </>
                  )}
                </button>

                <button
                  onClick={() => setResult(null)}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: 'rgba(245,240,232,0.3)',
                    fontSize: '0.75rem',
                    cursor: 'pointer',
                    textAlign: 'center',
                    padding: '0.5rem',
                    letterSpacing: '0.05em'
                  }}
                >
                  ← Пересчитать
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
