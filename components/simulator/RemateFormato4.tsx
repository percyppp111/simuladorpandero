import { useEffect, useMemo, useRef } from 'react';

import { calculateFormat4Plan, formatUsd } from '@/lib/simulator';

type Certificate = { id: string; amountUsd: number };
type Props = {
  certificateId: string;
  certificateOptions: readonly Certificate[];
  onCertificateChange: (id: string) => void;
  certificateUsd: number;
  monthlyPaymentUsd: number;
  entryUsd: number;
  exchangeRate: number;
  counts: { paid: number; advance: number };
  onCountsChange: (counts: { paid: number; advance: number }) => void;
};

type Format4Module = {
  formatFields: (values: unknown) => unknown;
  renderFormat4: (canvas: HTMLCanvasElement, values: unknown) => Promise<void>;
};

const WIDTH = 1024;
const HEIGHT = 1536;
const hitAreas = {
  certificate: { x: 68, y: 266, w: 440, h: 226 },
  paid: { x: 105, y: 1042, w: 217, h: 68 },
  advance: { x: 376, y: 1042, w: 279, h: 68 },
} as const;
let rendererPromise: Promise<Format4Module> | undefined;
function renderer() {
  return rendererPromise ??= import('./formato4-render.mjs') as Promise<Format4Module>;
}
function areaStyle(area: { x: number; y: number; w: number; h: number }) {
  return {
    left: `${area.x / WIDTH * 100}%`, top: `${area.y / HEIGHT * 100}%`,
    width: `${area.w / WIDTH * 100}%`, height: `${area.h / HEIGHT * 100}%`,
  };
}

export default function RemateFormato4({ certificateId, certificateOptions, onCertificateChange,
  certificateUsd, monthlyPaymentUsd, entryUsd, exchangeRate, counts, onCountsChange }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const updateCount = (field: 'paid' | 'advance', raw: string) => {
    const value = Math.max(0, Math.min(60, Math.trunc(Number(raw) || 0)));
    onCountsChange(field === 'paid'
      ? { paid: value, advance: Math.min(counts.advance, 60 - value) }
      : { paid: counts.paid, advance: Math.min(value, 60 - counts.paid) });
  };
  const record = useMemo(() => ({
    id: certificateId, certificateUsd, monthlyQuotaUsd: monthlyPaymentUsd,
    initialUsd: entryUsd, totalQuotas: 60, exchangeRate,
  }), [certificateId, certificateUsd, monthlyPaymentUsd, entryUsd, exchangeRate]);
  const paintKey = [certificateId, certificateUsd, monthlyPaymentUsd, entryUsd,
    exchangeRate, counts.paid, counts.advance].join('|');

  useEffect(() => {
    let active = true;
    const canvas = canvasRef.current;
    if (!canvas) return;
    canvas.dataset.formato4Rendered = '';
    delete canvas.dataset.formato4Error;
    void renderer().then(async ({ formatFields, renderFormat4 }) => {
      if (!active) return;
      const values = { ...record, ...calculateFormat4Plan(counts.paid, counts.advance, monthlyPaymentUsd) };
      await renderFormat4(canvas, { ...values, fields: formatFields(values) });
      if (active) canvas.dataset.formato4Rendered = paintKey;
    }).catch((error) => {
      if (active) canvas.dataset.formato4Error = String(error);
    });
    return () => { active = false; };
  }, [record, counts, monthlyPaymentUsd, paintKey]);

  return (
    <section aria-label="Formato 4: Remate y últimas cuotas" className="relative w-full overflow-hidden bg-white [container-type:inline-size]">
      <canvas ref={canvasRef} width={WIDTH} height={HEIGHT} aria-hidden="true"
        data-formato4-key={paintKey} className="block h-auto w-full" />
      <span className="sr-only">Certificado {formatUsd(certificateUsd)}; abonadas {counts.paid};
        a adelantar {counts.advance}; restantes {60 - counts.paid - counts.advance}.</span>
      <label className="absolute z-10 cursor-pointer focus-within:outline-2 focus-within:outline-blue-700"
        style={areaStyle(hitAreas.certificate)}>
        <span className="sr-only">Certificado del Formato 4</span>
        <select aria-label="Certificado del Formato 4" value={certificateId}
          onChange={(event) => onCertificateChange(event.target.value)}
          className="absolute inset-0 h-full w-full cursor-pointer appearance-none opacity-0">
          {certificateOptions.map((certificate) => <option key={certificate.id} value={certificate.id}>
            {formatUsd(certificate.amountUsd)}
          </option>)}
        </select>
      </label>
      {(['paid', 'advance'] as const).map((field) => (
        <label key={field} className="absolute z-10 focus-within:outline-2 focus-within:outline-blue-700"
          style={areaStyle(hitAreas[field])}>
          <span className="sr-only">{field === 'paid' ? 'Cuotas abonadas' : 'Cuotas a adelantar'}</span>
          <input type="number" inputMode="numeric" min={0} max={60 - counts[field === 'paid' ? 'advance' : 'paid']}
            step={1} value={counts[field]} onChange={(event) => updateCount(field, event.target.value)}
            aria-label={field === 'paid' ? 'Cuotas abonadas en Formato 4' : 'Cuotas a adelantar en Formato 4'}
            className="absolute inset-0 h-full w-full cursor-text appearance-none opacity-0 focus:bg-white focus:text-center focus:text-[6cqw] focus:font-bold focus:text-[#087DF7] focus:opacity-100 focus:outline-none" />
        </label>
      ))}
    </section>
  );
}
