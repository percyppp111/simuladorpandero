import { useEffect, useMemo, useRef } from 'react';

import { convertUsdToPen } from '@/lib/simulator';
import {
  FORMATO1_OFFSET_X,
  FORMATO1_OFFSET_Y,
  FORMATO1_ZOOM,
  pintarFormato1,
  type Formato1Valores,
} from '@/components/simulator/formato1-render';

type Props = {
  entryUsd: number;
  auctionMonth: number;
  auctionPayments: number;
  auctionAmountUsd: number;
  certificateUsd: number;
  monthlyPaymentUsd: number;
  proratedPaymentUsd: number;
  exchangeRate: number;
  paidPayments: number;
  advancedPayments: number;
  remainingPayments: number;
  optionARemainingPayments: number;
  optionBRemainingPayments: number;
  monthOptions: number[];
  paymentOptions: number[];
  onMonthChange: (value: number) => void;
  onPaymentsChange: (value: number) => void;
};

const controls = [
  { label: 'Mes de remate', x: 278, y: 804, width: 140, height: 73 },
  { label: 'Cuotas a adelantar', x: 612, y: 804, width: 126, height: 73 },
] as const;

export default function RemateImagenFormato1({
  entryUsd,
  auctionMonth,
  auctionPayments,
  auctionAmountUsd,
  certificateUsd,
  monthlyPaymentUsd,
  proratedPaymentUsd,
  exchangeRate,
  paidPayments,
  advancedPayments,
  remainingPayments,
  optionARemainingPayments,
  optionBRemainingPayments,
  monthOptions,
  paymentOptions,
  onMonthChange,
  onPaymentsChange,
}: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const values = useMemo<Formato1Valores>(() => ({
    inicioUsd: entryUsd,
    inicioPen: convertUsdToPen(entryUsd, exchangeRate),
    mesRemate: auctionMonth,
    cuotasAdelantar: advancedPayments,
    montoRemateUsd: auctionAmountUsd,
    montoRematePen: convertUsdToPen(auctionAmountUsd, exchangeRate),
    certificadoUsd: certificateUsd,
    certificadoPen: convertUsdToPen(certificateUsd, exchangeRate),
    restantes: remainingPayments,
    cuotasA: optionARemainingPayments,
    cuotaAUsd: monthlyPaymentUsd,
    cuotaAPen: convertUsdToPen(monthlyPaymentUsd, exchangeRate),
    cuotasB: optionBRemainingPayments,
    cuotaBUsd: proratedPaymentUsd,
    cuotaBPen: convertUsdToPen(proratedPaymentUsd, exchangeRate),
  }), [
    entryUsd, auctionMonth, advancedPayments, auctionAmountUsd, certificateUsd,
    remainingPayments, optionARemainingPayments, monthlyPaymentUsd,
    optionBRemainingPayments, proratedPaymentUsd, exchangeRate,
  ]);
  const paintKey = Object.values(values).join('|');

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    let cancelled = false;
    canvas.dataset.formato1Rendered = '';
    delete canvas.dataset.formato1Error;

    const paint = async () => {
      try {
        const image = new window.Image();
        image.src = '/assets/formato1-remate-base-sin-valores.png?v=1200x1655';
        await image.decode();
        await document.fonts.ready;
        if (cancelled) return;
        pintarFormato1(canvas, image, values);
        canvas.dataset.formato1Rendered = paintKey;
      } catch (error) {
        if (!cancelled) canvas.dataset.formato1Error = String(error);
      }
    };
    void paint();
    return () => { cancelled = true; };
  }, [paintKey, values]);

  return (
    <section
      aria-label="Formato 1: Simulación de remate"
      className="relative w-full overflow-hidden bg-white"
      style={{ containerType: 'inline-size', fontFamily: 'var(--font-geist-sans), Arial, sans-serif' }}
    >
      <canvas
        ref={canvasRef}
        width={1200}
        height={1655}
        aria-hidden="true"
        data-formato1-key={paintKey}
        className="block h-auto w-full"
      />
      <span className="sr-only">
        Inicio {entryUsd}; mes de remate {auctionMonth}; cuotas a adelantar {advancedPayments};
        monto de remate {auctionAmountUsd}; certificado {certificateUsd};
        pagadas {paidPayments}; adelantadas {advancedPayments}; restantes {remainingPayments}.
      </span>
      {controls.map((control, index) => (
        <label
          key={control.label}
          className="absolute z-10 min-h-11 min-w-11 cursor-pointer rounded-lg focus-within:outline-2 focus-within:outline-blue-700"
          style={{
            left: `${((control.x + control.width / 2) * FORMATO1_ZOOM + FORMATO1_OFFSET_X) / 12}%`,
            top: `${((control.y + control.height / 2) * FORMATO1_ZOOM + FORMATO1_OFFSET_Y) / 16.55}%`,
            width: `${control.width * FORMATO1_ZOOM / 12}%`,
            height: `${control.height * FORMATO1_ZOOM / 16.55}%`,
            transform: 'translate(-50%, -50%)',
          }}
        >
          <span className="sr-only">{control.label}</span>
          <select
            aria-label={`${control.label} en Formato 1`}
            value={index === 0 ? auctionMonth : auctionPayments}
            onChange={(event) => (index === 0 ? onMonthChange : onPaymentsChange)(Number(event.target.value))}
            className="absolute inset-0 h-full w-full cursor-pointer appearance-none opacity-0"
          >
            {(index === 0 ? monthOptions : paymentOptions).map((option) => (
              <option key={option} value={option}>{option}</option>
            ))}
          </select>
        </label>
      ))}
    </section>
  );
}
