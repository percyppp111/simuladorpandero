'use client';

import { useEffect, useRef } from 'react';
import { Inter } from 'next/font/google';

const inter = Inter({ subsets: ['latin'], weight: ['500', '800'], display: 'swap' });
const BASE_URL = '/assets/remate-azul-f1/base-sin-valores.png';
const WIDTH = 941;
const HEIGHT = 1747;
const TABLE_SOURCE_END = 1340;
const TABLE_TOP = 1378;
const TABLE_HEADER_HEIGHT = 92;
const ROW_HEIGHT = 84;
const TABLE_COLUMNS = [31, 280, 470, 685, 907];

export type RemateAzulDatos = {
  mes: string;
  adelanto: number;
  certS: string;
  remS: string;
  certUSD: string;
  remUSD: string;
  pagadas: number;
  adelantadas: number;
  restantes: number;
  plazoN: string;
  cuotaN: string;
  plazoS: string;
  plazoUSD: string;
  cuotaS: string;
  cuotaUSD: string;
};

type Campo = {
  key: keyof RemateAzulDatos;
  x: number;
  y: number;
  width: number;
  height: number;
  fontSize: number;
  color: string;
  mode?: 'cuotas' | 'pen' | 'usd';
};

const FIELDS: Campo[] = [
  { key: 'mes', x: 232, y: 379, width: 207, height: 101, fontSize: 97, color: '#061642' },
  { key: 'adelanto', x: 687, y: 379, width: 204, height: 101, fontSize: 101, color: '#061642' },
  { key: 'certS', x: 51, y: 600, width: 378, height: 69, fontSize: 53, color: 'white' },
  { key: 'remS', x: 521, y: 600, width: 372, height: 69, fontSize: 53, color: 'white' },
  { key: 'certUSD', x: 55, y: 679, width: 369, height: 46, fontSize: 35, color: '#05072d' },
  { key: 'remUSD', x: 520, y: 679, width: 375, height: 46, fontSize: 35, color: '#05072d' },
  { key: 'pagadas', x: 131, y: 1194, width: 163, height: 54, fontSize: 51, color: 'white', mode: 'cuotas' },
  { key: 'adelantadas', x: 411, y: 1194, width: 198, height: 54, fontSize: 51, color: 'white', mode: 'cuotas' },
  { key: 'restantes', x: 715, y: 1194, width: 191, height: 54, fontSize: 51, color: 'white', mode: 'cuotas' },
  { key: 'plazoN', x: TABLE_COLUMNS[1], y: TABLE_TOP + TABLE_HEADER_HEIGHT, width: 190, height: ROW_HEIGHT, fontSize: 36, color: '#05072d' },
  { key: 'cuotaN', x: TABLE_COLUMNS[1], y: TABLE_TOP + TABLE_HEADER_HEIGHT + ROW_HEIGHT, width: 190, height: ROW_HEIGHT, fontSize: 36, color: '#05072d' },
  { key: 'plazoS', x: TABLE_COLUMNS[2], y: TABLE_TOP + TABLE_HEADER_HEIGHT, width: 215, height: ROW_HEIGHT, fontSize: 39, color: '#0033bb', mode: 'pen' },
  { key: 'cuotaS', x: TABLE_COLUMNS[2], y: TABLE_TOP + TABLE_HEADER_HEIGHT + ROW_HEIGHT, width: 215, height: ROW_HEIGHT, fontSize: 39, color: '#0033bb', mode: 'pen' },
  { key: 'plazoUSD', x: TABLE_COLUMNS[3], y: TABLE_TOP + TABLE_HEADER_HEIGHT, width: 222, height: ROW_HEIGHT, fontSize: 36, color: '#05072d', mode: 'usd' },
  { key: 'cuotaUSD', x: TABLE_COLUMNS[3], y: TABLE_TOP + TABLE_HEADER_HEIGHT + ROW_HEIGHT, width: 222, height: ROW_HEIGHT, fontSize: 36, color: '#05072d', mode: 'usd' },
];

let baseImagePromise: Promise<HTMLImageElement> | undefined;

function loadBaseImage() {
  if (!baseImagePromise) {
    const image = new Image();
    image.src = BASE_URL;
    baseImagePromise = image.decode().then(() => image).catch((error) => {
      baseImagePromise = undefined;
      throw error;
    });
  }
  return baseImagePromise;
}

function paint(canvas: HTMLCanvasElement, image: HTMLImageElement, data: RemateAzulDatos) {
  canvas.width = WIDTH;
  canvas.height = HEIGHT;
  const context = canvas.getContext('2d');
  if (!context) throw new Error('No se pudo dibujar la proyección de remate');
  context.fillStyle = 'white';
  context.fillRect(0, 0, WIDTH, HEIGHT);
  context.drawImage(image, 0, 0, WIDTH, TABLE_SOURCE_END, 0, 0, WIDTH, TABLE_SOURCE_END);

  context.save();
  context.beginPath();
  context.roundRect(31, TABLE_TOP, 876, TABLE_HEADER_HEIGHT + ROW_HEIGHT * 2, 16);
  context.clip();
  const headerGradient = context.createLinearGradient(31, TABLE_TOP, 907, TABLE_TOP + TABLE_HEADER_HEIGHT);
  headerGradient.addColorStop(0, '#0844ca');
  headerGradient.addColorStop(1, '#052d9d');
  context.fillStyle = headerGradient;
  context.fillRect(31, TABLE_TOP, 876, TABLE_HEADER_HEIGHT);
  context.fillStyle = 'white';
  context.fillRect(31, TABLE_TOP + TABLE_HEADER_HEIGHT, 876, ROW_HEIGHT);
  context.fillStyle = '#dceefb';
  context.fillRect(31, TABLE_TOP + TABLE_HEADER_HEIGHT + ROW_HEIGHT, 876, ROW_HEIGHT);
  context.strokeStyle = '#0584ef';
  context.lineWidth = 1.5;
  context.beginPath();
  for (const x of TABLE_COLUMNS.slice(1, -1)) {
    context.moveTo(x, TABLE_TOP);
    context.lineTo(x, TABLE_TOP + TABLE_HEADER_HEIGHT + ROW_HEIGHT * 2);
  }
  for (const y of [TABLE_TOP + TABLE_HEADER_HEIGHT, TABLE_TOP + TABLE_HEADER_HEIGHT + ROW_HEIGHT]) {
    context.moveTo(31, y);
    context.lineTo(907, y);
  }
  context.stroke();
  context.restore();
  context.strokeStyle = '#0871e8';
  context.lineWidth = 1.5;
  context.beginPath();
  context.roundRect(31, TABLE_TOP, 876, TABLE_HEADER_HEIGHT + ROW_HEIGHT * 2, 16);
  context.stroke();
  context.textAlign = 'center';
  context.textBaseline = 'middle';
  context.fillStyle = 'white';
  context.font = '800 32px ' + inter.style.fontFamily;
  context.fillText('Opción', (TABLE_COLUMNS[0] + TABLE_COLUMNS[1]) / 2, TABLE_TOP + 51);
  context.fillText('Plazo', (TABLE_COLUMNS[1] + TABLE_COLUMNS[2]) / 2, TABLE_TOP + 51);
  for (const [index, currency] of [[2, 'S/'], [3, 'USD']] as const) {
    const center = (TABLE_COLUMNS[index] + TABLE_COLUMNS[index + 1]) / 2;
    context.fillText('Cuota', center, TABLE_TOP + 34);
    context.font = '800 29px ' + inter.style.fontFamily;
    context.fillText('mensual (' + currency + ')', center, TABLE_TOP + 70);
    context.font = '800 32px ' + inter.style.fontFamily;
  }
  context.textAlign = 'left';
  context.fillStyle = '#05072d';
  context.font = '800 34px ' + inter.style.fontFamily;
  context.fillText('Menor plazo', 55, TABLE_TOP + TABLE_HEADER_HEIGHT + ROW_HEIGHT / 2);
  context.fillText('Menor cuota', 55, TABLE_TOP + TABLE_HEADER_HEIGHT + ROW_HEIGHT * 1.5);
  context.textBaseline = 'alphabetic';

  for (const field of FIELDS) {
    const rawValue = String(data[field.key]);
    const value = field.mode === 'pen'
      ? rawValue.replace(/^S\/\s*/, '').replace(/\s+al mes$/, '')
      : field.mode === 'usd' ? rawValue.replace(/^USD\s*/, '') : rawValue;
    const parts: Array<{ text: string; weight: 500 | 800; size: number }> =
      field.mode === 'cuotas'
        ? [
            { text: value, weight: 800, size: field.fontSize },
            { text: ' ' + (Number(value) === 1 ? 'cuota' : 'cuotas'), weight: 500, size: 35 },
          ]
        : [{ text: value, weight: 800, size: field.fontSize }];
    const setFont = (part: (typeof parts)[number]) => {
      context.font = part.weight + ' ' + part.size + 'px ' + inter.style.fontFamily;
    };
    const textWidth = parts.reduce((total, part) => {
      setFont(part);
      return total + context.measureText(part.text).width;
    }, 0);
    const scale = Math.min(1, (field.width - 8) / Math.max(textWidth, 1));
    context.save();
    context.translate(
      field.x + (field.width - textWidth * scale) / 2,
      field.y + field.height / 2,
    );
    context.scale(scale, scale);
    context.fillStyle = field.color;
    setFont(parts[0]);
    const baseline = context.measureText('0').actualBoundingBoxAscent / 2;
    let offset = 0;
    for (const part of parts) {
      setFont(part);
      context.fillText(part.text, offset, baseline);
      offset += context.measureText(part.text).width;
    }
    context.restore();
  }
}

export default function RemateAzulFormato1({ data }: { data: RemateAzulDatos }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const renderKey = JSON.stringify(data);

  useEffect(() => {
    let cancelled = false;
    canvasRef.current?.removeAttribute('data-remate-azul-error');
    async function draw() {
      try {
        const [image] = await Promise.all([
          loadBaseImage(),
          document.fonts.load('800 53px ' + inter.style.fontFamily),
          document.fonts.load('500 35px ' + inter.style.fontFamily),
        ]);
        await document.fonts.ready;
        if (cancelled) return;
        const painted = document.createElement('canvas');
        paint(painted, image, data);
        if (cancelled || !canvasRef.current) return;
        const canvas = canvasRef.current;
        canvas.width = WIDTH;
        canvas.height = HEIGHT;
        canvas.getContext('2d')?.drawImage(painted, 0, 0);
        canvas.dataset.remateAzulRendered = renderKey;
      } catch {
        if (!cancelled && canvasRef.current) canvasRef.current.dataset.remateAzulError = 'No se pudo cargar la lámina';
      }
    }
    void draw();
    return () => { cancelled = true; };
  }, [data, renderKey]);

  return (
    <canvas
      ref={canvasRef}
      width={WIDTH}
      height={HEIGHT}
      data-remate-azul-key={renderKey}
      aria-label={'Simulación de remate. Mes ' + data.mes + ', ' + data.adelanto + (data.adelanto === 1 ? ' cuota' : ' cuotas') + ' a adelantar. Certificado ' + data.certS + ', ' + data.certUSD + '. Monto del remate ' + data.remS + ', ' + data.remUSD + '. Pagadas ' + data.pagadas + ', adelantadas ' + data.adelantadas + ', restantes ' + data.restantes + '. Menor plazo: ' + data.plazoN + ', ' + data.plazoS + ', ' + data.plazoUSD + '. Menor cuota: ' + data.cuotaN + ', ' + data.cuotaS + ', ' + data.cuotaUSD}
      className="block h-auto w-full"
    />
  );
}
