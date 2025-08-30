import React, { useState, useEffect } from 'react';

interface CurrencyConverterProps {
  rate: number;
  isRateSet: boolean;
}

const CurrencyConverter: React.FC<CurrencyConverterProps> = ({ rate, isRateSet }) => {
  const [bs, setBs] = useState('');
  const [usd, setUsd] = useState('');
  const [lastChanged, setLastChanged] = useState<'bs' | 'usd' | null>(null);

  // Reset fields if rate changes, but keep the user's last input
  useEffect(() => {
    if (!isRateSet) {
        setBs('');
        setUsd('');
        return;
    }
    if (lastChanged === 'bs') {
        const value = parseFloat(bs);
        if (!isNaN(value)) {
             setUsd((value / rate).toFixed(2));
        }
    } else if (lastChanged === 'usd') {
        const value = parseFloat(usd);
        if (!isNaN(value)) {
            setBs((value * rate).toFixed(2));
        }
    }
  }, [rate, isRateSet, bs, usd, lastChanged]);

  const handleBsChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setBs(value);
    setLastChanged('bs');

    if (isRateSet && value && !isNaN(parseFloat(value))) {
      const usdValue = parseFloat(value) / rate;
      setUsd(usdValue.toFixed(2));
    } else {
      setUsd('');
    }
  };

  const handleUsdChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setUsd(value);
    setLastChanged('usd');

    if (isRateSet && value && !isNaN(parseFloat(value))) {
      const bsValue = parseFloat(value) * rate;
      setBs(bsValue.toFixed(2));
    } else {
      setBs('');
    }
  };

  return (
    <div className={`bg-white p-6 rounded-lg shadow-md ${!isRateSet ? 'opacity-50 cursor-not-allowed' : ''}`}>
      <h2 className="text-xl font-bold text-slate-800 mb-4">Conversor Rápido de Moneda</h2>
      {!isRateSet && (
        <p className="text-sm text-center text-slate-500 mb-4">
          Establece la tasa de cambio para usar el conversor.
        </p>
      )}
      <div className="space-y-4">
        <div>
          <label htmlFor="bs-converter" className="block text-sm font-medium text-slate-700 mb-1">
            Monto en Bolívares (Bs)
          </label>
          <input
            type="number"
            id="bs-converter"
            value={bs}
            onChange={handleBsChange}
            placeholder="0.00"
            disabled={!isRateSet}
            step="0.01"
            min="0"
            className="input"
          />
        </div>
        <div className="flex justify-center items-center text-slate-400">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                <path strokeLinecap="round" strokeLinejoin="round" d="M7.5 21 3 16.5m0 0L7.5 12M3 16.5h13.5m0-13.5L21 7.5m0 0L16.5 12M21 7.5H7.5" />
            </svg>
        </div>
        <div>
          <label htmlFor="usd-converter" className="block text-sm font-medium text-slate-700 mb-1">
            Monto en Dólares ($)
          </label>
          <input
            type="number"
            id="usd-converter"
            value={usd}
            onChange={handleUsdChange}
            placeholder="0.00"
            disabled={!isRateSet}
            step="0.01"
            min="0"
            className="input"
          />
        </div>
      </div>
    </div>
  );
};

export default CurrencyConverter;
