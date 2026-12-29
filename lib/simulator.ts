export const TOTAL_TERM_MONTHS = 60;
export const MIN_SIMULATOR_VALUE = 1;
export const MAX_GROUP_PROGRESS = 20;
export const MAX_AUCTION_MONTH = 23;
export const MAX_AUCTION_PAYMENTS = TOTAL_TERM_MONTHS - MIN_SIMULATOR_VALUE;
export const DEFAULT_EXCHANGE_RATE = 3.45;
export const QUICK_AUCTION_MONTHS = [1, 3, 6, 9, 12] as const;
export const QUICK_AUCTION_PAYMENTS = [5, 10, 15, 20, 25] as const;
export const SCENARIO_NAMES = ['Opción A', 'Opción B', 'Opción C'] as const;

export const GROUP_PROGRESS_OPTIONS = Array.from(
  { length: MAX_GROUP_PROGRESS },
  (_, index) => index + MIN_SIMULATOR_VALUE,
);

export type Certificate = {
  id: string;
  amountUsd: number;
  termMonths: number;
};

export const CERTIFICATES: Certificate[] = [
  12934.77, 14377.3, 15819.84, 17743.23, 19666.61, 21590, 23513.38, 25869.53,
  27312.07, 28754.61, 30197.14, 31639.68, 32120.53, 33563.07, 34043.91,
  35486.45, 37409.84, 39333.22, 40246.83, 41689.37, 43612.76, 45536.14,
  47026.76, 49382.91, 51739.06, 53229.68, 55153.06, 57509.21, 59961.53,
  61404.06, 62846.6, 64673.83, 66116.36, 68616.76, 70540.14, 72896.29, 75252.44,
  77608.59, 78666.44, 80589.83, 83378.74, 84917.44, 86359.98, 88283.37,
  90543.36, 92130.14, 94053.52, 96409.67, 99198.59, 103478.12,
].map((amountUsd) => ({
  id: `cert-${amountUsd.toFixed(2).replace('.', '')}`,
  amountUsd,
  termMonths: TOTAL_TERM_MONTHS,
}));

export const PANDERO_YA_C4_CERTIFICATES: Certificate[] = [
  12000, 13853.28, 15706.56, 17559.84, 19413.12, 21266.4, 23119.69, 24000,
  25853.28, 27706.56, 29559.84, 31413.12, 33266.4, 35119.68, 36000,
  36972.96, 37853.28, 38826.24, 39706.56, 40679.52, 41559.84, 42532.8,
  43413.12, 44386.09, 45266.4, 46239.38, 47119.69, 48000, 48972.96,
  50826.24, 51706.56, 52679.52, 54532.8, 55413.12, 56386.08, 58239.38,
  60000, 61853.28, 63706.56, 65559.84, 66532.8, 67505.78, 69359.07,
  70239.38, 71119.69, 72000,
].map((amountUsd) => ({
  id: `c4-cert-${amountUsd.toFixed(2).replace('.', '')}`,
  amountUsd,
  termMonths: TOTAL_TERM_MONTHS,
}));

export function calculateRegistrationUsd(
  amountUsd: number,
  registrationRate = 0.04,
  discountRate = 0,
) {
  return amountUsd * registrationRate * 1.18 * (1 - discountRate);
}

export function calculateTermMonths(groupProgress: number) {
  return TOTAL_TERM_MONTHS - normalizeGroupProgress(groupProgress) + 1;
}

export function calculateMonthlyFeeUsd(
  amountUsd: number,
  termMonths: number,
  administrationRate: number,
) {
  return (amountUsd * (1 + administrationRate * 1.18)) / termMonths;
}

export function calculateTotalEntryUsd(
  amountUsd: number,
  monthlyFeeUsd: number,
  registrationRate = 0.04,
  registrationDiscountRate = 0,
) {
  return (
    calculateRegistrationUsd(
      amountUsd,
      registrationRate,
      registrationDiscountRate,
    ) + monthlyFeeUsd
  );
}

export function convertUsdToPen(amountUsd: number, exchangeRate: number) {
  return amountUsd * exchangeRate;
}

export function formatUsd(value: number) {
  return `$${value.toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

export function formatPen(value: number) {
  return `S/ ${value.toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

function clampInteger(value: number, minimum: number, maximum: number) {
  const integerValue = Number.isFinite(value) ? Math.trunc(value) : minimum;
  return Math.min(Math.max(integerValue, minimum), maximum);
}

export function normalizeGroupProgress(value: number) {
  return clampInteger(value, MIN_SIMULATOR_VALUE, MAX_GROUP_PROGRESS);
}

const REMATE_PROBABILITY_LEVELS = {
  'Muy baja': { color: '#EF4444', range: 'Menos del 31%' },
  Baja: { color: '#F08A19', range: '31%-60%' },
  Media: { color: '#EAB308', range: '61%-80%' },
  Alta: { color: '#2563EB', range: '81%-90%' },
  'Muy alta': { color: '#16A34A', range: 'Más del 90%' },
} as const;

const REMATE_PROBABILITY_MATRIX = [
  ['Muy baja', 'Baja', 'Media', 'Alta', 'Muy alta'],
  ['Muy baja', 'Media', 'Alta', 'Muy alta', 'Muy alta'],
  ['Muy baja', 'Media', 'Alta', 'Muy alta', 'Muy alta'],
  ['Muy baja', 'Media', 'Muy alta', 'Muy alta', 'Muy alta'],
  ['Muy baja', 'Media', 'Muy alta', 'Muy alta', 'Muy alta'],
  ['Muy baja', 'Media', 'Muy alta', 'Muy alta', 'Muy alta'],
] as const;

export function getRemateProbability(month: number, quotas: number) {
  const noReference = { level: 'Sin referencia', color: '#94A3B8', range: '—' } as const;
  if (!Number.isInteger(month) || !Number.isInteger(quotas) || month < 1 || month > 19 || quotas < 1 || quotas > 30) {
    return noReference;
  }
  const monthBand = month <= 3 ? 0 : month <= 6 ? 1 : month <= 9 ? 2 : month <= 12 ? 3 : month <= 15 ? 4 : 5;
  const quotaBand = quotas <= 5 ? 0 : quotas <= 15 ? 1 : quotas <= 20 ? 2 : quotas <= 25 ? 3 : 4;
  const level = REMATE_PROBABILITY_MATRIX[monthBand][quotaBand];
  return { level, ...REMATE_PROBABILITY_LEVELS[level] };
}

export function calculatePlan(
  mesRemate: number,
  cuotasRemate: number,
  groupProgress = MIN_SIMULATOR_VALUE,
) {
  const avanceGrupo =
    normalizeGroupProgress(groupProgress) - MIN_SIMULATOR_VALUE;
  const cuotasPagadas = clampInteger(
    mesRemate,
    MIN_SIMULATOR_VALUE,
    MAX_AUCTION_MONTH,
  );
  const maximoCuotasAdelantadas =
    TOTAL_TERM_MONTHS - avanceGrupo - cuotasPagadas;
  const cuotasAdelantadas = clampInteger(
    cuotasRemate,
    MIN_SIMULATOR_VALUE,
    maximoCuotasAdelantadas,
  );
  const cuotasRestantes =
    TOTAL_TERM_MONTHS - avanceGrupo - cuotasPagadas - cuotasAdelantadas;

  return {
    avanceGrupo,
    cuotasPagadas,
    cuotasAdelantadas,
    cuotasRestantes,
    maximoCuotasAdelantadas,
  };
}

export function calculateProratedPayment(
  mesRemate: number,
  cuotasRemate: number,
  monthlyFeeUsd: number,
  termMonths = TOTAL_TERM_MONTHS,
) {
  const cuotasRestantes = Math.max(termMonths - mesRemate - cuotasRemate, 0);
  const cuotasRestantesProrrateo = Math.max(termMonths - mesRemate, 1);
  const cuotaProrrateadaUsd =
    (cuotasRestantes * monthlyFeeUsd) / cuotasRestantesProrrateo;

  return {
    cuotasRestantes,
    cuotasRestantesProrrateo,
    cuotaProrrateadaUsd,
  };
}

export function calculateFormat4Plan(paidInput: number, advanceInput: number, monthlyFeeUsd: number) {
  const paid = Math.min(TOTAL_TERM_MONTHS, Math.max(0, Math.trunc(paidInput) || 0));
  const advance = Math.min(TOTAL_TERM_MONTHS - paid, Math.max(0, Math.trunc(advanceInput) || 0));
  const { cuotasRestantes, cuotaProrrateadaUsd } = calculateProratedPayment(
    paid, advance, monthlyFeeUsd, TOTAL_TERM_MONTHS,
  );
  return {
    paid,
    advance,
    remaining: cuotasRestantes,
    total: TOTAL_TERM_MONTHS,
    remateUsd: advance * monthlyFeeUsd,
    shortCount: cuotasRestantes,
    shortUsd: cuotasRestantes > 0 ? monthlyFeeUsd : 0,
    lowCount: TOTAL_TERM_MONTHS - paid,
    lowUsd: paid < TOTAL_TERM_MONTHS ? cuotaProrrateadaUsd : 0,
  };
}
