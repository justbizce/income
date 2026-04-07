import React, { useMemo, useState } from 'react';

function formatRub(value: number) {
  return new Intl.NumberFormat('ru-RU', {
    style: 'currency',
    currency: 'RUB',
    maximumFractionDigits: 0,
  }).format(Number.isFinite(value) ? value : 0);
}

export default function App() {
  const [target, setTarget] = useState(50000);

  const capital = useMemo(() => {
    const yieldRate = 0.13;
    return (target * 12) / yieldRate;
  }, [target]);

  return (
    <div style={{ padding: 20, background: '#020617', minHeight: '100vh', color: 'white', fontFamily: 'Inter, Arial, sans-serif' }}>
      <h1 style={{ fontSize: 32, fontWeight: 'bold', margin: 0 }}>Собери свой пассивный доход</h1>
      <p style={{ opacity: 0.7, marginTop: 12 }}>
        Показывает, сколько нужно вложить в облигации, чтобы получать доход
      </p>

      <div style={{ marginTop: 20 }}>
        <input
          type="number"
          value={target}
          onChange={(e) => setTarget(Number(e.target.value))}
          style={{ padding: 10, fontSize: 16, borderRadius: 8, border: '1px solid #334155', background: '#0f172a', color: 'white' }}
        />
      </div>

      <div style={{ marginTop: 20 }}>
        <h2 style={{ marginBottom: 8 }}>Нужно вложить:</h2>
        <div style={{ fontSize: 28 }}>{formatRub(capital)}</div>
      </div>
    </div>
  );
}

console.assert(formatRub(1000).includes('₽'), 'Currency format should include ₽');
