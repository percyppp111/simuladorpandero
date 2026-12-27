import Image from 'next/image';

import { formatPen, formatUsd } from '@/lib/simulator';

type Props = {
  entryUsd: number;
  auctionAmountUsd: number;
  certificateUsd: number;
  exchangeRate: number;
  auctionMonth: number;
  monthOptions: number[];
  onMonthChange: (value: number) => void;
  auctionPayments: number;
  paymentOptions: number[];
  onPaymentsChange: (value: number) => void;
};

// Coordenadas de posiciones-valores.json, sobre la base de 1200 × 1658 px.
const slots = [
  { id: 'inicioUsd', label: 'Inicio USD', x: 420, y: 301, width: 375, height: 88, fontSize: 60, weight: 700, color: '#ffffff' },
  { id: 'inicioPen', label: 'Inicio PEN', x: 803, y: 301, width: 348, height: 88, fontSize: 49, weight: 650, color: '#07142f' },
  { id: 'mesRemate', label: 'Mes de remate', x: 260, y: 1101, width: 130, height: 117, fontSize: 77, weight: 700, color: '#07142f' },
  { id: 'cuotasAdelantar', label: 'Cuotas a adelantar', x: 578, y: 1102, width: 126, height: 114, fontSize: 77, weight: 700, color: '#07142f' },
  { id: 'remateUsd', label: 'Monto de remate USD', x: 750, y: 1072, width: 418, height: 76, fontSize: 60, weight: 700, color: '#ffffff' },
  { id: 'rematePen', label: 'Monto de remate PEN', x: 750, y: 1154, width: 418, height: 74, fontSize: 44, weight: 650, color: '#07142f' },
  { id: 'certificadoUsd', label: 'Certificado USD', x: 632, y: 1360, width: 529, height: 88, fontSize: 65, weight: 700, color: '#ffffff' },
  { id: 'certificadoPen', label: 'Certificado PEN', x: 632, y: 1456, width: 529, height: 81, fontSize: 48, weight: 650, color: '#07142f' },
] as const;

export default function RemateFormato3({
  entryUsd,
  auctionAmountUsd,
  certificateUsd,
  exchangeRate,
  auctionMonth,
  monthOptions,
  onMonthChange,
  auctionPayments,
  paymentOptions,
  onPaymentsChange,
}: Props) {
  const values: Record<(typeof slots)[number]['id'], string> = {
    inicioUsd: formatUsd(entryUsd),
    inicioPen: formatPen(entryUsd * exchangeRate),
    mesRemate: String(auctionMonth).padStart(2, '0'),
    cuotasAdelantar: String(auctionPayments).padStart(2, '0'),
    remateUsd: formatUsd(auctionAmountUsd),
    rematePen: formatPen(auctionAmountUsd * exchangeRate),
    certificadoUsd: formatUsd(certificateUsd),
    certificadoPen: formatPen(certificateUsd * exchangeRate),
  };

  return (
      <section
        aria-label="Formato 3: Así funciona Pandero Auto"
        className="relative aspect-[1200/1658] w-full overflow-hidden bg-white"
        style={{ containerType: 'inline-size' }}
      >
        <Image
          src="/assets/formato3-base-sin-valores.png"
          alt="Cuatro pasos de Pandero Auto: primer pago, asambleas mensuales, adjudicación por remate y elección del auto"
          fill
          priority
          unoptimized
          sizes="(max-width: 736px) 100vw, 736px"
          className="object-contain"
        />
        {slots.map((slot) => {
          const value = values[slot.id];
          // Reducir la fuente conserva la proporción de los glifos para importes largos.
          const fittedSize = Math.min(slot.fontSize, (slot.width - 16) / (value.length * 0.58));
          return (
            <div key={slot.id}>
            <span className="sr-only">{slot.label}: {value}</span>
            <svg
              aria-hidden="true"
              viewBox={`0 0 ${slot.width} ${slot.height}`}
              className="absolute overflow-visible"
              style={{
                left: `${slot.x / 12}%`,
                top: `${slot.y / 16.58}%`,
                width: `${slot.width / 12}%`,
                height: `${slot.height / 16.58}%`,
              }}
            >
              <text
                x="50%"
                y="50%"
                textAnchor="middle"
                dominantBaseline="central"
                fill={slot.color}
                fontSize={fittedSize}
                fontWeight={slot.weight}
                fontFamily="Arial, Helvetica, sans-serif"
              >
                {value}
              </text>
            </svg>
            </div>
          );
        })}
        {([
          { label: 'Mes de remate', slot: slots[2], value: auctionMonth, options: monthOptions, onChange: onMonthChange },
          { label: 'Cuotas a adelantar', slot: slots[3], value: auctionPayments, options: paymentOptions, onChange: onPaymentsChange },
        ] as const).map(({ label, slot, value, options, onChange }) => (
          <label
            key={label}
            data-auction-export-hide
            className="absolute z-10 min-h-11 min-w-11 cursor-pointer rounded-lg focus-within:outline-2 focus-within:outline-blue-700"
            style={{
              left: `${(slot.x + slot.width / 2) / 12}%`,
              top: `${(slot.y + slot.height / 2) / 16.58}%`,
              width: `${slot.width / 12}%`,
              height: `${slot.height / 16.58}%`,
              transform: 'translate(-50%, -50%)',
            }}
          >
            <span className="sr-only">{label}</span>
            <span aria-hidden="true" className="pointer-events-none absolute right-0 top-0 rounded-full bg-white/90 px-0.5 text-[clamp(10px,1.7cqw,18px)] leading-none text-blue-700">⌄</span>
            <select
              aria-label={`${label} en Formato 3`}
              value={value}
              onChange={(event) => onChange(Number(event.target.value))}
              className="absolute inset-0 h-full w-full cursor-pointer appearance-none opacity-0"
            >
              {options.map((option) => <option key={option} value={option}>{option}</option>)}
            </select>
          </label>
        ))}
      </section>
  );
}
