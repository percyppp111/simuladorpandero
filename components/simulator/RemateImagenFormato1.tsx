import { useEffect, useMemo, useRef, useState } from 'react';

import { convertUsdToPen, formatUsd } from '@/lib/simulator';
import {
  FORMATO1,
  cargarFormato1,
  dibujarFormato1,
  type AssetsFormato1,
  type DatosFormato1,
} from '@/components/simulator/formato1-render';

type Props = {
  certificateId: string;
  certificateOptions: readonly { id: string; amountUsd: number }[];
  onCertificateChange: (id: string) => void;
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

export default function RemateImagenFormato1({
  certificateId,
  certificateOptions,
  onCertificateChange,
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
  const [assets, setAssets] = useState<AssetsFormato1 | null>(null);
  const datos = useMemo<DatosFormato1>(() => ({
    capitalInicioUsd: entryUsd,
    capitalInicioPen: convertUsdToPen(entryUsd, exchangeRate),
    remateUsd: auctionAmountUsd,
    rematePen: convertUsdToPen(auctionAmountUsd, exchangeRate),
    certificadoUsd: certificateUsd,
    certificadoPen: convertUsdToPen(certificateUsd, exchangeRate),
    mesRemate: auctionMonth,
    cuotasAdelantar: advancedPayments,
    cuotasRestantes: remainingPayments,
    cuotasMenorPlazo: optionARemainingPayments,
    cuotaMenorPlazoUsd: monthlyPaymentUsd,
    cuotaMenorPlazoPen: convertUsdToPen(monthlyPaymentUsd, exchangeRate),
    cuotasMenorCuota: optionBRemainingPayments,
    cuotaMenorCuotaUsd: proratedPaymentUsd,
    cuotaMenorCuotaPen: convertUsdToPen(proratedPaymentUsd, exchangeRate),
  }), [
    entryUsd, auctionAmountUsd, certificateUsd, auctionMonth, advancedPayments,
    remainingPayments, optionARemainingPayments, optionBRemainingPayments,
    monthlyPaymentUsd, proratedPaymentUsd, exchangeRate,
  ]);
  const paintKey = Object.values(datos).join('|');

  useEffect(() => {
    let active = true;
    void cargarFormato1().then((loaded) => {
      if (active) setAssets(loaded);
    }).catch((error) => {
      if (active && canvasRef.current) canvasRef.current.dataset.formato1Error = String(error);
    });
    return () => { active = false; };
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    canvas.dataset.formato1Rendered = '';
    delete canvas.dataset.formato1Error;
    if (!assets) return;
    try {
      dibujarFormato1(canvas, assets, datos);
      canvas.dataset.formato1Rendered = paintKey;
    } catch (error) {
      canvas.dataset.formato1Error = String(error);
    }
  }, [assets, datos, paintKey]);

  return (
    <section aria-label="Formato 1: Simulación de remate" className="relative w-full overflow-hidden bg-white">
      <canvas
        ref={canvasRef}
        width={FORMATO1.width}
        height={FORMATO1.height}
        aria-hidden="true"
        data-formato1-key={paintKey}
        className="block h-auto w-full"
      />
      <span className="sr-only">
        Inicio {entryUsd}; mes de remate {auctionMonth}; cuotas a adelantar {advancedPayments};
        monto de remate {auctionAmountUsd}; certificado {certificateUsd}; pagadas {paidPayments};
        restantes {remainingPayments}; menor plazo {optionARemainingPayments} cuotas;
        menor cuota {optionBRemainingPayments} cuotas.
      </span>
      <label
        className="absolute z-10 cursor-pointer focus-within:outline-2 focus-within:outline-blue-700"
        style={{ left: '53.6%', top: '35.6%', width: '42.3%', height: '4.1%' }}
      >
        <span className="sr-only">Certificado adjudicado en dólares</span>
        <select
          aria-label="Certificado adjudicado en Formato 1"
          value={certificateId}
          onChange={(event) => onCertificateChange(event.target.value)}
          className="absolute inset-0 h-full w-full cursor-pointer appearance-none opacity-0"
        >
          {certificateOptions.map((certificate) => (
            <option key={certificate.id} value={certificate.id}>
              {formatUsd(certificate.amountUsd)}
            </option>
          ))}
        </select>
      </label>
      {([
        { field: 'mesRemate', value: auctionMonth, options: monthOptions, onChange: onMonthChange },
        { field: 'cuotasAdelantar', value: auctionPayments, options: paymentOptions, onChange: onPaymentsChange },
      ] as const).map(({ field, value, options, onChange }) => {
        const rect = FORMATO1.selects[field];
        return (
          <label
            key={field}
            className="absolute z-10 min-h-11 min-w-11 cursor-pointer focus-within:outline-2 focus-within:outline-blue-700"
            style={{
              left: `${rect.x / FORMATO1.width * 100}%`,
              top: `${rect.y / FORMATO1.height * 100}%`,
              width: `${rect.width / FORMATO1.width * 100}%`,
              height: `${rect.height / FORMATO1.height * 100}%`,
            }}
          >
            <span className="sr-only">{rect.label}</span>
            <select
              aria-label={`${rect.label} en Formato 1`}
              value={value}
              onChange={(event) => onChange(Number(event.target.value))}
              className="absolute inset-0 h-full w-full cursor-pointer appearance-none opacity-0"
            >
              {options.map((option) => (
                <option key={option} value={option}>
                  {field === 'mesRemate' ? String(option).padStart(2, '0') : option}
                </option>
              ))}
            </select>
          </label>
        );
      })}
    </section>
  );
}
