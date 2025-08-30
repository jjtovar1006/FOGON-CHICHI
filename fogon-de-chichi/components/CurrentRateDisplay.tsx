import React from 'react';

interface CurrentRateDisplayProps {
    rate: number;
}

const CurrentRateDisplay: React.FC<CurrentRateDisplayProps> = ({ rate }) => {
    return (
        <div className="bg-amber-400 text-slate-900 p-4 rounded-lg shadow-md text-center font-bold h-full flex items-center justify-center">
            <span>
                {rate > 0 ? `Tasa de cambio actual: 1 USD = ${rate.toFixed(2)} Bs` : 'Tasa de cambio actual: No establecida'}
            </span>
        </div>
    );
};

export default CurrentRateDisplay;