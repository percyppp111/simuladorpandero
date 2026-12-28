import { formatPen, formatUsd } from '@/lib/simulator';

export interface Formato1Valores {
  inicioUsd: number;
  inicioPen: number;
  montoRemateUsd: number;
  montoRematePen: number;
  certificadoUsd: number;
  certificadoPen: number;
  mesRemate: number;
  cuotasAdelantar: number;
  restantes: number;
  cuotasA: number;
  cuotaAUsd: number;
  cuotaAPen: number;
  cuotasB: number;
  cuotaBUsd: number;
  cuotaBPen: number;
}

const WIDTH = 1200;
const HEIGHT = 1655;
export const FORMATO1_ZOOM = 1.05;
export const FORMATO1_OFFSET_X = -30;
export const FORMATO1_OFFSET_Y = -60;
const DARK = '#050716';
const BLUE = '#0750AF';
const usd = (value: number) => formatUsd(value).replace(/^\$/, '$ ');
const pen = (value: number, digits: 0 | 2) => digits === 2
  ? formatPen(value)
  : `S/ ${value.toLocaleString('en-US', { maximumFractionDigits: 0 })}`;

type Field = {
  rect: readonly [number, number, number, number];
  value: string;
  size: number;
  weight: 700 | 800;
  color: string;
};

function drawField(ctx: CanvasRenderingContext2D, field: Field, fontFamily: string) {
  const [x, y, width, height] = field.rect;
  ctx.save();
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = field.color;
  let size = field.size;
  do {
    ctx.font = `${field.weight} ${size}px ${fontFamily}`;
    if (ctx.measureText(field.value).width <= width - 4 || size <= 22) break;
    size -= 1;
  } while (size > 21);
  ctx.fillText(field.value, x + width / 2, y + height / 2 + 3);
  ctx.restore();
}

export function pintarFormato1(
  canvas: HTMLCanvasElement,
  base: HTMLImageElement,
  values: Formato1Valores,
) {
  if (base.naturalWidth !== WIDTH || base.naturalHeight !== HEIGHT) {
    throw new Error('La base del Formato 1 debe medir 1200 × 1655 píxeles');
  }
  canvas.width = WIDTH;
  canvas.height = HEIGHT;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas 2D no disponible');
  ctx.save();
  ctx.setTransform(FORMATO1_ZOOM, 0, 0, FORMATO1_ZOOM, FORMATO1_OFFSET_X, FORMATO1_OFFSET_Y);
  ctx.drawImage(base, 0, 0);

  // Cajas de Remate-Formato-1-zonas.json; los textos fijos permanecen en la base.
  const fields: Field[] = [
    { rect: [772, 258, 265, 65], value: usd(values.inicioUsd), size: 63, weight: 700, color: '#FFFFFF' },
    { rect: [790, 333, 245, 56], value: pen(values.inicioPen, 0), size: 49, weight: 700, color: '#080B1F' },
    { rect: [175, 552, 335, 61], value: usd(values.montoRemateUsd), size: 63, weight: 700, color: '#FFFFFF' },
    { rect: [219, 630, 253, 57], value: pen(values.montoRematePen, 0), size: 49, weight: 700, color: '#080B1F' },
    { rect: [682, 552, 357, 61], value: usd(values.certificadoUsd), size: 62, weight: 700, color: '#FFFFFF' },
    { rect: [697, 631, 328, 56], value: pen(values.certificadoPen, 2), size: 48, weight: 700, color: '#080B1F' },
    { rect: [278, 804, 140, 73], value: String(values.mesRemate).padStart(2, '0'), size: 78, weight: 800, color: DARK },
    { rect: [612, 804, 126, 73], value: String(values.cuotasAdelantar), size: 78, weight: 800, color: DARK },
    { rect: [930, 804, 118, 73], value: String(values.restantes), size: 78, weight: 800, color: DARK },
    { rect: [579, 1387, 115, 55], value: String(values.cuotasA), size: 59, weight: 800, color: DARK },
    { rect: [790, 1379, 247, 63], value: usd(values.cuotaAUsd), size: 57, weight: 700, color: BLUE },
    { rect: [844, 1441, 142, 39], value: pen(values.cuotaAPen, 0), size: 36, weight: 700, color: '#07091A' },
    { rect: [579, 1513, 115, 58], value: String(values.cuotasB), size: 59, weight: 800, color: DARK },
    { rect: [790, 1510, 247, 60], value: usd(values.cuotaBUsd), size: 57, weight: 700, color: BLUE },
    { rect: [844, 1568, 142, 42], value: pen(values.cuotaBPen, 0), size: 36, weight: 700, color: '#07091A' },
  ];
  const fontFamily = getComputedStyle(canvas).fontFamily || 'Arial, sans-serif';
  fields.forEach((field) => drawField(ctx, field, fontFamily));
  ctx.restore();
}
