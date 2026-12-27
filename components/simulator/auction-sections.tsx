import Image from 'next/image';
import { useState } from 'react';
import {
  ArrowDown,
  CalendarDays,
  ChartNoAxesColumnIncreasing,
  ChevronDown,
  Clock3,
  Coins,
  Flag,
  Leaf,
  MessageCircle,
  Phone,
  Zap,
} from 'lucide-react';

import { getRemateProbability, MIN_SIMULATOR_VALUE } from '@/lib/simulator';
import RemateAzulFormato1 from '@/components/simulator/RemateAzulFormato1';
import RemateFormato3 from '@/components/simulator/RemateFormato3';

const AUCTION_MONTH_OPTIONS = Array.from(
  { length: 23 },
  (_, index) => index + MIN_SIMULATOR_VALUE,
);
const AUCTION_PAYMENT_OPTIONS = Array.from(
  { length: 35 },
  (_, index) => index + MIN_SIMULATOR_VALUE,
);

type AuctionSimulationSectionProps = {
  format?: 1 | 2 | 3;
  entryUsdValue: number;
  auctionAmountUsdValue: number;
  certificateUsdValue: number;
  exchangeRate: number;
  advisorName: string;
  advisorPhone: string;
  proposalDate: string;
  auctionMonth: number;
  auctionAssemblyMonth: number;
  showRemateProbability: boolean;
  onMonthChange: (month: number) => void;
  auctionPayments: number;
  onPaymentsChange: (payments: number) => void;
  auctionAmountUsd: string;
  auctionAmountPen: string;
  certificateUsd: string;
  certificatePen: string;
  paidPayments: number;
  remainingPayments: number;
  optionARemainingPayments: number;
  optionAPaymentUsd: string;
  optionAPaymentPen: string;
  optionBRemainingPayments: number;
  optionBPaymentUsd: string;
  optionBPaymentPen: string;
  fixedAuctionTotal?: number;
  showProrationOption?: boolean;
  isDirectPlan?: boolean;
};

export function AuctionSimulationSection({
  format = 1,
  entryUsdValue,
  auctionAmountUsdValue,
  certificateUsdValue,
  exchangeRate,
  advisorName,
  advisorPhone,
  proposalDate,
  auctionMonth,
  auctionAssemblyMonth,
  showRemateProbability,
  onMonthChange,
  auctionPayments,
  onPaymentsChange,
  auctionAmountUsd,
  auctionAmountPen,
  certificateUsd,
  certificatePen,
  paidPayments,
  remainingPayments,
  optionARemainingPayments,
  optionAPaymentUsd,
  optionAPaymentPen,
  optionBRemainingPayments,
  optionBPaymentUsd,
  optionBPaymentPen,
  fixedAuctionTotal,
  showProrationOption = true,
  isDirectPlan = false,
}: AuctionSimulationSectionProps) {
  const [showProration, setShowProration] = useState(true);
  const showProbability = !isDirectPlan && showRemateProbability;
  const remateProbability = getRemateProbability(auctionAssemblyMonth, auctionPayments);
  const monthOptions = fixedAuctionTotal
    ? AUCTION_MONTH_OPTIONS.filter((month) => {
        const payments = fixedAuctionTotal - month;
        return AUCTION_PAYMENT_OPTIONS.includes(payments);
      })
    : AUCTION_MONTH_OPTIONS;
  const paymentOptions = fixedAuctionTotal
    ? AUCTION_PAYMENT_OPTIONS.filter((payments) => {
        const month = fixedAuctionTotal - payments;
        return AUCTION_MONTH_OPTIONS.includes(month);
      })
    : AUCTION_PAYMENT_OPTIONS;
  const controls = [
    {
      id: 'auctionMonth',
      label: 'Mes de remate',
      value: auctionMonth,
      options: monthOptions,
      onChange: onMonthChange,
      Icon: Flag,
      optionLabel: (value: number) => `Mes ${value}`,
    },
    {
      id: 'auctionPayments',
      label: 'Cuotas a adelantar',
      value: auctionPayments,
      options: paymentOptions,
      onChange: onPaymentsChange,
      Icon: CalendarDays,
      optionLabel: (value: number) => `${value} cuotas`,
    },
  ];
  const options = [
    {
      name: 'A',
      label: 'Menor plazo',
      badge: 'Mantén tu cuota',
      remaining: optionARemainingPayments,
      usd: optionAPaymentUsd,
      pen: optionAPaymentPen,
      Icon: Clock3,
      green: false,
    },
    {
      name: 'B',
      label: 'Menor cuota',
      badge: 'Mantén tu plazo',
      remaining: optionBRemainingPayments,
      usd: optionBPaymentUsd,
      pen: optionBPaymentPen,
      Icon: ArrowDown,
      green: true,
    },
  ];
  const renderOptionCard = ({
    name,
    label,
    badge,
    remaining,
    usd,
    pen,
    Icon,
    green,
  }: (typeof options)[number]) => (
    <div className={`relative grid min-h-[19.5cqw] grid-cols-[35%_27%_38%] items-stretch rounded-[3.4cqw] border-[0.32cqw] px-[2cqw] py-[2cqw] ${green ? 'border-[#08a63b] bg-[linear-gradient(110deg,#e8faef_0%,#f2fff7_100%)]' : 'border-[#126bdf] bg-[linear-gradient(110deg,#e3f1ff_0%,#eef8ff_100%)]'}`}>
      <dt className={`flex min-w-0 flex-col items-start justify-center pr-[1cqw] text-left ${green ? 'text-[#07832c]' : 'text-[#0b58cf]'}`}>
        <span className={`absolute left-[2cqw] top-0 z-10 inline-flex -translate-y-1/2 whitespace-nowrap rounded-full px-[2cqw] py-[0.7cqw] text-[2.45cqw] font-bold leading-none text-white ${green ? 'bg-[linear-gradient(100deg,#06a52f,#03c840)]' : 'bg-[linear-gradient(100deg,#0069ed,#0050d8)]'}`}>Opción {name}</span>
        <span className="flex items-center gap-[0.8cqw] whitespace-nowrap text-[3.6cqw] font-extrabold leading-none">
          <Icon aria-hidden="true" className="size-[3.8cqw] shrink-0" strokeWidth={2.5} />
          {label}
        </span>
        <span className="mt-[1cqw] block whitespace-nowrap pl-[4.6cqw] text-[2.5cqw] font-medium leading-none text-[#425473]">{badge}</span>
      </dt>
      <dd className={`grid min-w-0 grid-rows-[3cqw_8cqw_3.1cqw] place-items-center content-center border-x px-[0.7cqw] text-center ${green ? 'border-[#91ddb0]' : 'border-[#89c8f5]'}`}>
        <span className="block whitespace-nowrap text-[2.4cqw] font-semibold leading-tight text-[#252d4d]">Cuotas restantes</span>
        <strong className="block text-[7.1cqw] font-bold leading-none text-black">{remaining}</strong>
        <span className="block text-[2.7cqw] font-medium leading-none text-[#374151]">{remaining === 1 ? 'cuota' : 'cuotas'}</span>
      </dd>
      <dd className="grid min-w-0 grid-rows-[3cqw_8cqw_3.1cqw] place-items-center content-center pl-[1cqw] text-center">
        <span className="block whitespace-nowrap text-[2.4cqw] font-semibold leading-tight text-[#252d4d]">{green ? 'Nueva cuota mensual' : 'Cuota mensual'}</span>
        <strong className={`block whitespace-nowrap font-bold leading-none tracking-[-0.045em] text-[#034aff] ${usd.length > 8 ? 'text-[5.2cqw]' : 'text-[6.4cqw]'}`}>{usd}</strong>
        <span className={`block whitespace-nowrap font-medium leading-tight text-[#374151] ${pen.length > 10 ? 'text-[2.75cqw]' : 'text-[3.05cqw]'}`}>{pen}</span>
      </dd>
    </div>
  );

  if (format === 3 && !isDirectPlan) {
    return (
      <RemateFormato3
        entryUsd={entryUsdValue}
        auctionAmountUsd={auctionAmountUsdValue}
        certificateUsd={certificateUsdValue}
        exchangeRate={exchangeRate}
        auctionMonth={auctionMonth}
        monthOptions={monthOptions}
        onMonthChange={onMonthChange}
        auctionPayments={auctionPayments}
        paymentOptions={paymentOptions}
        onPaymentsChange={onPaymentsChange}
      />
    );
  }

  if (format === 1 && !isDirectPlan) {
    const usdLabel = (value: string) => value.replace(/^\$/, 'USD ');
    const quotaLabel = (count: number) => count + (count === 1 ? ' cuota' : ' cuotas');
    const data = {
      mes: String(auctionMonth).padStart(2, '0'),
      adelanto: auctionPayments,
      certS: certificatePen,
      remS: auctionAmountPen,
      certUSD: usdLabel(certificateUsd),
      remUSD: usdLabel(auctionAmountUsd),
      pagadas: paidPayments,
      adelantadas: auctionPayments,
      restantes: remainingPayments,
      plazoN: quotaLabel(optionARemainingPayments),
      cuotaN: quotaLabel(optionBRemainingPayments),
      plazoS: optionAPaymentPen + ' al mes',
      plazoUSD: usdLabel(optionAPaymentUsd),
      cuotaS: optionBPaymentPen + ' al mes',
      cuotaUSD: usdLabel(optionBPaymentUsd),
    };

    return (
      <section
        aria-label="Proyección de remate"
        className="order-1 min-w-0 overflow-hidden bg-white"
        style={{ containerType: 'inline-size', fontFamily: 'var(--font-geist-sans), Arial, Helvetica, sans-serif' }}
      >
        <header className="relative z-10 px-[4.5cqw] pb-[2cqw] pt-[3cqw]">
          <div className="grid grid-cols-[0.9fr_1.2fr_0.9fr] items-center gap-[1.6cqw]">
            <div className="relative min-w-0 pl-[3cqw]">
              <span aria-hidden="true" className="absolute inset-y-0 left-0 w-[0.75cqw] rounded-full bg-[#12b9e9]" />
              <strong className="block whitespace-nowrap text-[2.7cqw] font-semibold leading-none tracking-[-0.025em] text-slate-950">{advisorName || '—'}</strong>
              <span className="mt-[0.6cqw] flex items-center gap-[0.6cqw] whitespace-nowrap text-[2.7cqw] font-semibold leading-none text-slate-950">
                <span className="relative inline-flex size-[2.3cqw] shrink-0 items-center justify-center text-[#16a34a]" aria-hidden="true">
                  <MessageCircle className="size-full" strokeWidth={2.2} />
                  <Phone className="absolute size-[1.05cqw]" strokeWidth={2.5} />
                </span>
                {advisorPhone || '—'}
              </span>
            </div>
            <div className="flex min-h-[7.4cqw] items-center gap-[1.8cqw] pl-[1cqw]">
              <CalendarDays className="size-[4.2cqw] shrink-0 text-[#0875e6]" aria-hidden="true" />
              <span className="text-[2.5cqw] font-medium leading-[1.05] tracking-[-0.025em] text-slate-950">
                Fecha:
                <strong className="mt-[0.35cqw] block whitespace-nowrap text-[2.25cqw] font-medium leading-none">{proposalDate}</strong>
              </span>
            </div>
            <div className="relative h-[9.4cqw] w-full">
              <Image src="/assets/pandero-auto-logo.png" alt="Pandero AUTO" fill sizes="128px" className="origin-right scale-90 object-contain object-right" />
            </div>
          </div>
        </header>
        <div className="relative -mt-[11cqw] w-full">
          <RemateAzulFormato1 data={data} />
          {controls.map(({ id, label, value, options: values, onChange, optionLabel }, index) => (
            <label
              key={id}
              className="absolute top-[18.1%] h-[12.2%] w-[45.6%] cursor-pointer rounded-[3cqw] focus-within:outline-2 focus-within:outline-blue-600"
              style={index === 0 ? { left: '3.2%' } : { right: '3.2%' }}
            >
              <span className="sr-only">{label}</span>
              <select
                id={id}
                name={id}
                aria-label={label}
                value={value}
                onChange={(event) => onChange(Number(event.target.value))}
                className="h-full w-full cursor-pointer appearance-none opacity-0"
              >
                {values.map((option) => <option key={option} value={option}>{id === 'auctionPayments' && option === 1 ? '1 cuota' : optionLabel(option)}</option>)}
              </select>
            </label>
          ))}
          {showProbability && (
            <span
              className="absolute left-[52%] top-[44%] rounded-full bg-white/95 px-[1.5cqw] py-[0.5cqw] text-[2cqw] font-semibold text-[#052566] shadow-sm"
              aria-label={'Probabilidad referencial: ' + remateProbability.level + ', ' + remateProbability.range + '. No garantiza la adjudicación'}
            >
              {remateProbability.level} · {remateProbability.range}
            </span>
          )}
        </div>
      </section>
    );
  }

  if (format === 2 && !isDirectPlan) {
    const renderClassicOption = ({ name, label, badge, remaining, usd, pen, green }: (typeof options)[number]) => {
      const Icon = green ? Leaf : Zap;
      return (
        <div className={`relative grid min-h-[20.6cqw] grid-cols-[40%_24%_36%] items-center rounded-[2.6cqw] border-[0.3cqw] border-b-[0.45cqw] px-[2.3cqw] py-[2.2cqw] shadow-[0_0.4cqw_0.6cqw_#1689e612] ${green ? 'border-[#08c54b] bg-[linear-gradient(120deg,#e2faed_0%,#f8fffb_55%,#e9fcf1_100%)]' : 'border-[#069af7] bg-[linear-gradient(120deg,#e9f6ff_0%,#f7fcff_55%,#e2f2ff_100%)]'}`}>
          <span aria-hidden="true" className={`pointer-events-none absolute left-0 top-0 h-[14cqw] w-[10cqw] rounded-tl-[2.3cqw] [clip-path:polygon(0_0,100%_0,0_100%)] ${green ? 'bg-gradient-to-br from-[#a8f2ad] to-[#dcfbe0]' : 'bg-gradient-to-br from-[#9ed4fa] to-[#def1ff]'}`} />
          <span className={`absolute left-[6.6cqw] top-0 z-10 flex -translate-y-1/2 items-center overflow-hidden rounded-full text-white shadow-[0_0.4cqw_0.6cqw_#123e5f30] ${green ? 'bg-[linear-gradient(100deg,#00b400_0%,#009843_100%)]' : 'bg-[linear-gradient(100deg,#009cff_0%,#0048dc_100%)]'}`}>
            <span className="flex h-[5cqw] w-[5.5cqw] items-center justify-center bg-white/10"><Icon aria-hidden="true" className={`size-[3.6cqw] ${green ? '' : 'fill-current'}`} /></span>
            <span className="whitespace-nowrap px-[1.4cqw] text-[3cqw] font-extrabold leading-none tracking-[-0.03em]">{badge}</span>
          </span>
          <dt className="relative min-w-0 pl-[2.2cqw]">
            <strong className="mt-[0.9cqw] block whitespace-nowrap text-[4.7cqw] font-extrabold leading-[1.1] tracking-[-0.035em] text-black">{label}</strong>
            <span className="mt-[0.5cqw] block text-[3cqw] font-medium leading-tight text-[#737d9c]">Opción {name}</span>
          </dt>
          <dd className={`relative border-x py-[0.6cqw] text-center ${green ? 'border-[#09ba53]' : 'border-[#126bff]'}`}>
            <strong className="block text-[7.5cqw] font-extrabold leading-none tracking-tight text-black">{remaining}</strong>
            <span className="mt-[0.7cqw] block whitespace-nowrap text-[2.4cqw] leading-tight tracking-[-0.03em] text-[#4e5270]">cuotas restantes</span>
          </dd>
          <dd className="relative min-w-0 px-[1cqw] text-center">
            <strong className={`block whitespace-nowrap font-extrabold leading-[1.1] tracking-[-0.045em] text-[#034aff] ${usd.length > 8 ? 'text-[4.9cqw]' : 'text-[6cqw]'}`}>{usd}</strong>
            <span className={`mt-[0.8cqw] block whitespace-nowrap font-semibold leading-[1.1] tracking-[-0.035em] text-[#44445e] ${pen.length > 9 ? 'text-[3.5cqw]' : 'text-[4cqw]'}`}>{pen}</span>
          </dd>
        </div>
      );
    };

    return (
      <section aria-labelledby="auctionSimulationTitle" className="order-1 min-w-0 border border-sky-200/80 bg-white shadow-[0_8px_22px_rgb(15_73_122/12%)]" style={{ containerType: 'inline-size', fontFamily: 'var(--font-geist-sans), Arial, Helvetica, sans-serif' }}>
        <header className="px-[4.5cqw] pt-[3cqw]">
          <div className="grid grid-cols-[0.9fr_1.2fr_0.9fr] items-center gap-[1.6cqw]">
            <div className="relative min-w-0 pl-[3cqw]">
              <span aria-hidden="true" className="absolute inset-y-0 left-0 w-[0.75cqw] rounded-full bg-[#12b9e9]" />
              <strong className="block whitespace-nowrap text-[2.8cqw] font-extrabold leading-none tracking-[-0.025em] text-slate-950">{advisorName || '—'}</strong>
              <span className="mt-[0.6cqw] block whitespace-nowrap text-[2.8cqw] font-extrabold leading-none text-slate-950">{advisorPhone || '—'}</span>
            </div>
            <div className="flex min-h-[7.4cqw] items-center gap-[1.8cqw] border-l border-[#0875e6] pl-[3.5cqw]">
              <CalendarDays className="size-[5.2cqw] shrink-0 text-[#0875e6]" aria-hidden="true" />
              <span className="text-[2.1cqw] font-extrabold leading-[1.05] tracking-[-0.025em] text-slate-950">Fecha:<strong className="mt-[0.35cqw] block whitespace-nowrap text-[2.8cqw] font-extrabold leading-none">{proposalDate}</strong></span>
            </div>
            <div className="relative h-[9.4cqw] w-full"><Image src="/assets/pandero-auto-logo.png" alt="Pandero AUTO" fill sizes="128px" className="object-contain object-right" /></div>
          </div>
          <h2 id="auctionSimulationTitle" className="mt-[2.2cqw] text-center text-[6.8cqw] font-extrabold leading-[1.12] tracking-[-0.035em] text-black">Remate y Últimas Cuotas</h2>
          <p className="mt-[0.6cqw] text-center text-[3.5cqw] font-medium leading-tight tracking-[-0.025em] text-[#737fa9]">¡Acorta tu plazo o reduce tu cuota!</p>
          <span aria-hidden="true" className="mx-auto mb-[2.6cqw] mt-[2cqw] block h-[1.2cqw] w-[19cqw] rounded-full bg-[#0454ff]" />
        </header>
        <div className="px-[3.2cqw] pb-[4.2cqw]">
          <div className="grid grid-cols-2 gap-[1.6cqw]">
            <div className="grid gap-[1.6cqw]">
              {[controls[1], controls[0]].map(({ id, label, value, options: controlOptions, onChange, Icon, optionLabel }) => (
                <div key={id} className="flex items-center gap-[1.5cqw] rounded-[2.4cqw] bg-gradient-to-br from-[#e7f3ff] to-[#deecfa] p-[2cqw]">
                  <span className="flex size-[9.5cqw] shrink-0 items-center justify-center rounded-full border border-white bg-gradient-to-br from-white/70 to-blue-200/50 text-[#034aff]"><Icon aria-hidden="true" className={`size-[5.4cqw] ${id === 'auctionMonth' ? 'fill-sky-400' : ''}`} /></span>
                  <div className="min-w-0 flex-1">
                    <label htmlFor={`classic-${id}`} className="mb-[1cqw] block whitespace-nowrap text-[3.2cqw] font-extrabold leading-tight tracking-[-0.045em] text-black">{label}</label>
                    <div className="relative">
                      <select id={`classic-${id}`} value={value} onChange={(event) => onChange(Number(event.target.value))} className="h-[5.4cqw] min-h-7 w-full appearance-none rounded-[1.2cqw] border border-blue-300 bg-white pl-[1.6cqw] pr-[4cqw] text-[3.2cqw] font-medium text-black shadow-sm focus-visible:outline-2 focus-visible:outline-blue-600">
                        {controlOptions.map((option) => <option key={option} value={option}>{optionLabel(option)}</option>)}
                      </select>
                      <ChevronDown aria-hidden="true" className="pointer-events-none absolute right-[1.4cqw] top-1/2 size-[3cqw] -translate-y-1/2 text-[#38375f]" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <section aria-labelledby="auctionCapitalTitle" className={`flex flex-col rounded-[3.2cqw] border-2 border-cyan-400 bg-gradient-to-br from-[#f2fbff] to-[#cfe8fb] px-[2.2cqw] py-[1.1cqw] text-center shadow-[0_5px_8px_#00bfff20] ${showProbability ? 'justify-center' : 'justify-start'}`}>
              <div className="flex items-center justify-center gap-[1.1cqw] border-b-2 border-cyan-400 pb-[0.6cqw]">
                <span className="flex size-[8.5cqw] shrink-0 items-center justify-center rounded-full border border-white bg-sky-100 text-[#034aff]"><svg aria-hidden="true" viewBox="0 0 32 36" className="size-[5.4cqw]" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 9 9 4Q8 0 12 2L16 4 20 2Q24 0 23 4L20 9M12 9H20C23 12 29 17 29 24C29 38 3 38 3 24C3 17 9 12 12 9Z" /><path d="M20 18C18 15 12 16 12 19C12 23 20 21 20 25C20 29 13 29 12 26M16 14V31" /></svg></span>
                <h3 id="auctionCapitalTitle" className="min-w-0 whitespace-nowrap text-[3.55cqw] font-extrabold tracking-[-0.045em] text-black">Capital de Remate</h3>
              </div>
              <strong className={`block whitespace-nowrap font-extrabold leading-tight tracking-[-0.045em] text-[#003dce] ${showProbability ? 'mt-[0.8cqw]' : 'mt-auto'} ${auctionAmountUsd.length > 9 ? 'text-[5.6cqw]' : 'text-[6.6cqw]'}`}>{auctionAmountUsd}</strong>
              <span className={`block whitespace-nowrap text-[4.3cqw] font-semibold leading-tight tracking-[-0.03em] text-[#333554] ${showProbability ? '' : 'mb-auto'}`}>{auctionAmountPen}</span>
              {showProbability && <span className="mt-[0.8cqw] flex items-center justify-center gap-[0.7cqw] whitespace-nowrap text-[2.35cqw] font-semibold leading-none text-[#333554]" title="Probabilidad referencial. No garantiza la adjudicación"><span className="size-[1.65cqw] shrink-0 rounded-full" style={{ backgroundColor: remateProbability.color, boxShadow: `0 0 0.8cqw ${remateProbability.color}80` }} aria-hidden="true" />{remateProbability.level} · {remateProbability.range}</span>}
            </section>
          </div>
          <div className="mx-[1cqw] mt-[3cqw]" aria-labelledby="auctionOptionsTitle">
            <div className="relative flex h-[7.4cqw] items-center overflow-hidden rounded-[1.8cqw] bg-[linear-gradient(105deg,#043dff_0%,#0035c5_40%,#0065db_100%)] px-[3.6cqw] text-white shadow-sm">
              <span aria-hidden="true" className="absolute inset-y-0 right-0 w-[15cqw] bg-gradient-to-r from-[#1687f8] to-[#37aaff] [clip-path:polygon(42%_0,100%_0,100%_100%,0_100%)]" />
              <h3 id="auctionOptionsTitle" className="relative flex items-center gap-[2.2cqw] whitespace-nowrap text-[4.2cqw] font-extrabold leading-tight tracking-[-0.03em]"><ChartNoAxesColumnIncreasing aria-hidden="true" className="size-[5.4cqw] shrink-0 border-r border-white/80 pr-[1.5cqw]" />Resumen de tu simulación</h3>
            </div>
            <dl className="mt-[2cqw] grid grid-cols-3 divide-x divide-[#3984ff] rounded-[2.2cqw] border-[0.15cqw] border-[#c4e5ff] bg-[linear-gradient(115deg,#f2f9ff_0%,#f9fcff_55%,#edf5fa_100%)] px-[1cqw] py-[1.6cqw] shadow-[0_2px_5px_#1689e609]">
              {[
                { label: 'Pagadas', value: paidPayments, Icon: Coins, icon: 'bg-gradient-to-br from-[#e1f4ff] to-[#c9eaff] text-[#008cff]' },
                { label: 'Adelantadas', value: auctionPayments, Icon: CalendarDays, icon: 'bg-gradient-to-br from-[#fff9ec] to-[#ffeed3] text-[#ff7900]' },
                { label: 'Restantes', value: remainingPayments, Icon: Clock3, icon: 'bg-gradient-to-br from-[#e9fff4] to-[#d1f8e8] text-[#00953a]' },
              ].map(({ label, value, Icon, icon }) => (
                <div key={label} className="grid min-w-0 grid-cols-[auto_minmax(0,1fr)] items-center gap-[2cqw] px-[2cqw]">
                  <span className={`flex size-[6.8cqw] shrink-0 items-center justify-center rounded-full shadow-[0_0.5cqw_0.7cqw_#243f5620] ${icon}`}><Icon aria-hidden="true" className="size-[4cqw]" strokeWidth={2.2} /></span>
                  <div className="min-w-0"><dt className="whitespace-nowrap text-[2.55cqw] font-bold leading-tight tracking-[-0.035em] text-[#090c34]">{label}</dt><dd className="mt-[0.3cqw] flex items-baseline gap-[1cqw] whitespace-nowrap"><strong className="text-[4.6cqw] font-extrabold leading-none tracking-tight text-black">{value}</strong><span className="text-[3.4cqw] font-medium leading-none tracking-tight text-[#090c24]">{value === 1 ? 'cuota' : 'cuotas'}</span></dd></div>
                </div>
              ))}
            </dl>
            <h4 id="auctionChoiceTitle" className="mt-[2.8cqw] flex items-center gap-[1.7cqw] whitespace-nowrap text-center text-[4cqw] font-bold leading-tight tracking-[-0.035em] text-[#0c51b6]"><span aria-hidden="true" className="h-[0.25cqw] min-w-0 flex-1 bg-[#095bd4] shadow-[0_0.3cqw_0_#dbeafe]" />Elige cómo prefieres continuar<span aria-hidden="true" className="h-[0.25cqw] min-w-0 flex-1 bg-[#095bd4] shadow-[0_0.3cqw_0_#dbeafe]" /></h4>
            <div aria-labelledby="auctionChoiceTitle" className="mt-[4cqw] pb-[1.2cqw]">
              <div className="relative">{renderClassicOption(options[0])}{showProrationOption && <button type="button" aria-controls="prorationOption" aria-expanded={showProration} aria-label={showProration ? 'Ocultar prorrateo' : 'Mostrar prorrateo'} onClick={() => setShowProration((visible) => !visible)} className="absolute bottom-0 left-1/2 z-20 flex size-[3.8cqw] min-h-5 min-w-5 -translate-x-1/2 translate-y-1/2 items-center justify-center rounded-full border-[0.16cqw] border-[#08a544] bg-[#e7faed] text-[#087632] shadow-[0_0.25cqw_0.45cqw_#08763220] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#08a544]"><ChevronDown aria-hidden="true" className={`size-[2.6cqw] min-h-3 min-w-3 transition-transform ${showProration ? 'rotate-180' : ''}`} /></button>}</div>
              {showProrationOption && showProration && <div id="prorationOption" className="mt-[2.8cqw]">{renderClassicOption(options[1])}</div>}
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      aria-labelledby="auctionSimulationTitle"
      className="order-1 min-w-0 border border-sky-200/80 bg-white shadow-[0_8px_22px_rgb(15_73_122/12%)]"
      style={{
        containerType: 'inline-size',
        fontFamily: 'var(--font-geist-sans), Arial, Helvetica, sans-serif',
      }}
    >
      <header className="px-[4.5cqw] pt-[3cqw]">
        <div className="grid grid-cols-[0.9fr_1.2fr_0.9fr] items-center gap-[1.6cqw]">
          <div className="relative min-w-0 pl-[3cqw]">
            <span
              aria-hidden="true"
              className="absolute inset-y-0 left-0 w-[0.75cqw] rounded-full bg-[#12b9e9]"
            />
            <strong className="block whitespace-nowrap text-[2.7cqw] font-semibold leading-none tracking-[-0.025em] text-slate-950">
              {advisorName || '—'}
            </strong>
            <span className="mt-[0.6cqw] flex items-center gap-[0.6cqw] whitespace-nowrap text-[2.7cqw] font-semibold leading-none text-slate-950">
              <span className="relative inline-flex size-[2.3cqw] shrink-0 items-center justify-center text-[#16a34a]" aria-hidden="true">
                <MessageCircle className="size-full" strokeWidth={2.2} />
                <Phone className="absolute size-[1.05cqw]" strokeWidth={2.5} />
              </span>
              {advisorPhone || '—'}
            </span>
          </div>
          <div className="flex min-h-[7.4cqw] items-center gap-[1.8cqw] pl-[1cqw]">
            <CalendarDays className="size-[3.8cqw] shrink-0 text-[#0875e6]" aria-hidden="true" />
            <span className="text-[2.5cqw] font-medium leading-[1.05] tracking-[-0.025em] text-slate-950">
              Fecha:
              <strong className="mt-[0.35cqw] block whitespace-nowrap text-[2.25cqw] font-medium leading-none">{proposalDate}</strong>
            </span>
          </div>
          <div className="relative h-[9.4cqw] w-full">
            <Image
              src="/assets/pandero-auto-logo.png"
              alt="Pandero AUTO"
              fill
              sizes="128px"
              className="origin-right scale-90 object-contain object-right"
            />
          </div>
        </div>
        <h2
          id="auctionSimulationTitle"
          className="mt-[2.2cqw] text-center text-[6cqw] font-bold leading-[1.12] tracking-[-0.035em] text-black"
        >
          {isDirectPlan ? 'Pandero YA | Plan Directo' : 'Proyección de remate'}
        </h2>
        <p className="mt-[0.6cqw] text-center text-[3.5cqw] font-medium leading-tight tracking-[-0.025em] text-[#737fa9]">
          {isDirectPlan
            ? '¡24 cuotas, adjudicación directa!'
            : '¡Acorta tu plazo o reduce tu cuota!'}
        </p>
        <span
          aria-hidden="true"
          className="mx-auto mb-[1.5cqw] mt-[1.4cqw] block h-[0.85cqw] w-[13.3cqw] rounded-full bg-[#0454ff]"
        />
      </header>

      <div className="px-[3.2cqw] pb-[4.2cqw]">
        <div className={isDirectPlan ? 'grid grid-cols-2 gap-[1.2cqw]' : 'grid h-[22.6cqw] grid-cols-2 gap-[1.6cqw]'}>
          <div className={isDirectPlan ? 'grid gap-[1.2cqw]' : 'grid grid-rows-2 gap-[1.1cqw]'}>
            {controls.map(
              ({ id, label, value, options, onChange, Icon, optionLabel }) => (
                <div
                  key={id}
                  className={isDirectPlan ? 'flex min-w-0 items-center gap-[1.5cqw] rounded-[2.4cqw] bg-gradient-to-br from-[#e7f3ff] to-[#deecfa] p-[1.1cqw]' : 'flex min-w-0 items-center gap-[1.6cqw] rounded-[2.4cqw] bg-gradient-to-br from-[#e7f3ff] to-[#deecfa] px-[1.2cqw] focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-blue-600'}
                >
                  <span className={`relative flex shrink-0 items-center justify-center rounded-full border border-white text-[#034aff] ${isDirectPlan ? 'size-[5.8cqw] bg-gradient-to-br from-white/70 to-blue-200/50' : 'size-[5.8cqw] bg-white/20'}`}>
                    <Icon
                      aria-hidden="true"
                      className={`size-[3.2cqw] ${id === 'auctionMonth' ? 'fill-sky-400' : ''}`}
                    />
                  </span>
                  <div className="relative min-w-0 flex-1">
                    <label
                      htmlFor={id}
                      className={`block whitespace-nowrap font-semibold leading-tight tracking-[-0.045em] text-black ${isDirectPlan ? 'mb-[0.3cqw] text-[2.9cqw]' : 'mb-[0.3cqw] text-[2.9cqw]'}`}
                    >
                      {label}
                    </label>
                    <div className="relative">
                      <select
                        id={id}
                        name={id}
                        value={value}
                        onChange={(event) =>
                          onChange(Number(event.target.value))
                        }
                        className={isDirectPlan ? 'h-[5.4cqw] min-h-7 w-full appearance-none rounded-[1.2cqw] border border-blue-300 bg-white pl-[1.6cqw] pr-[4cqw] text-[3.2cqw] font-medium text-black shadow-sm focus-visible:outline-2 focus-visible:outline-blue-600' : 'absolute inset-0 z-10 h-full w-full cursor-pointer appearance-none opacity-0'}
                      >
                        {options.map((option) => (
                          <option key={option} value={option}>
                            {optionLabel(option)}
                          </option>
                        ))}
                      </select>
                      <ChevronDown
                        aria-hidden="true"
                        className={`pointer-events-none absolute right-[1.4cqw] top-1/2 size-[3cqw] -translate-y-1/2 text-[#38375f] ${isDirectPlan ? '' : 'hidden'}`}
                      />
                      <strong data-auction-export-value className={`whitespace-nowrap font-bold leading-tight text-black ${isDirectPlan ? 'hidden text-[3.7cqw]' : 'block text-[3.7cqw]'}`}>
                        {optionLabel(value)}
                      </strong>
                    </div>
                  </div>
                </div>
              ),
            )}
          </div>
          <section
            aria-labelledby="auctionCapitalTitle"
            className={`flex min-w-0 flex-col text-center ${isDirectPlan ? 'justify-center rounded-[3.2cqw] border-2 border-cyan-400 bg-gradient-to-br from-[#e7f3ff] to-[#deecfa] px-[1.4cqw] py-[1.8cqw] shadow-[0_5px_8px_#00bfff20]' : 'items-center justify-center rounded-[3.2cqw] border-2 border-cyan-400 bg-gradient-to-br from-[#e7f3ff] to-[#deecfa] px-[1.4cqw] py-[1.1cqw] shadow-[0_5px_8px_#00bfff20]'}`}
          >
            <div className={`relative z-10 flex items-center justify-center ${isDirectPlan ? 'gap-[0.8cqw] pb-[0.5cqw]' : 'gap-[1.1cqw] pb-[0.3cqw]'}`}>
              <span className={`flex shrink-0 items-center justify-center rounded-full border border-white bg-sky-100 text-[#034aff] ${isDirectPlan ? 'size-[5cqw]' : 'size-[5.1cqw]'}`}>
                <svg
                  aria-hidden="true"
                  viewBox="0 0 32 36"
                  className={isDirectPlan ? 'size-[3.1cqw]' : 'size-[3.2cqw]'}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M12 9 9 4Q8 0 12 2L16 4 20 2Q24 0 23 4L20 9M12 9H20C23 12 29 17 29 24C29 38 3 38 3 24C3 17 9 12 12 9Z" />
                  <path d="M20 18C18 15 12 16 12 19C12 23 20 21 20 25C20 29 13 29 12 26M16 14V31" />
                </svg>
              </span>
              <h3
                id="auctionCapitalTitle"
                className={`min-w-0 whitespace-nowrap font-bold text-black ${isDirectPlan ? 'text-[2.9cqw] tracking-[-0.055em]' : 'text-[2.9cqw] tracking-[-0.045em]'}`}
              >
                {isDirectPlan ? 'Adelanto de cuotas' : 'Monto del remate'}
              </h3>
            </div>
            <strong
              className={`relative z-10 block whitespace-nowrap font-bold leading-tight tracking-[-0.045em] text-[#003dce] ${isDirectPlan ? 'mt-[1.4cqw]' : 'mt-[0.8cqw]'} ${auctionAmountUsd.length > 9 ? (isDirectPlan ? 'text-[6cqw]' : 'text-[5.6cqw]') : (isDirectPlan ? 'text-[7.3cqw]' : 'text-[6.6cqw]')}`}
            >
              {auctionAmountUsd}
            </strong>
            <span className={`relative z-10 block whitespace-nowrap font-semibold leading-tight tracking-[-0.03em] text-[#333554] ${isDirectPlan ? 'text-[4.8cqw]' : 'text-[4.3cqw]'}`}>
              {auctionAmountPen}
            </span>
            {showProbability && (
              <span
                className="relative z-10 mt-[0.8cqw] flex items-center justify-center gap-[0.7cqw] whitespace-nowrap text-[2.35cqw] font-semibold leading-none text-[#333554]"
                title="Probabilidad referencial. No garantiza la adjudicación"
                aria-label={`Probabilidad referencial: ${remateProbability.level}, ${remateProbability.range}. No garantiza la adjudicación`}
              >
                <span
                  className="size-[1.65cqw] shrink-0 rounded-full"
                  style={{ backgroundColor: remateProbability.color, boxShadow: `0 0 0.8cqw ${remateProbability.color}80` }}
                  aria-hidden="true"
                />
                {remateProbability.level} · {remateProbability.range}
              </span>
            )}
          </section>
        </div>

        <div className="mx-[1cqw] mt-[3cqw]" aria-labelledby="auctionOptionsTitle">
          <div className="flex items-center gap-[1.7cqw] text-[#0c51b6]">
            <span aria-hidden="true" className="h-[0.15cqw] min-w-0 flex-1 bg-[#82b4e5]" />
            <h3
              id="auctionOptionsTitle"
              className="whitespace-nowrap text-[4.2cqw] font-extrabold leading-tight tracking-[-0.03em]"
            >
              Resumen de tu escenario
            </h3>
            <span aria-hidden="true" className="h-[0.15cqw] min-w-0 flex-1 bg-[#82b4e5]" />
          </div>

          <dl className="mt-[1.2cqw] grid grid-cols-3 divide-x divide-[#a5cdec] rounded-[2.2cqw] border-[0.15cqw] border-[#c4e5ff] bg-[linear-gradient(115deg,#f2f9ff_0%,#f9fcff_55%,#edf5fa_100%)] px-[1cqw] py-[1cqw] shadow-[0_2px_5px_#1689e609]">
            {[
              {
                label: 'Pagadas',
                value: paidPayments,
                Icon: Coins,
                icon: 'bg-gradient-to-br from-[#e1f4ff] to-[#c9eaff] text-[#008cff]',
              },
              {
                label: 'Adelantadas',
                value: auctionPayments,
                Icon: CalendarDays,
                icon: 'bg-gradient-to-br from-[#fff9ec] to-[#ffeed3] text-[#ff7900]',
              },
              {
                label: 'Restantes',
                value: remainingPayments,
                Icon: Clock3,
                icon: 'bg-gradient-to-br from-[#e9fff4] to-[#d1f8e8] text-[#00953a]',
              },
            ].map(
              ({ label, value, Icon, icon }) => (
                <div
                  key={label}
                  className="grid min-w-0 grid-cols-[auto_minmax(0,1fr)] items-center gap-[2cqw] px-[2cqw]"
                >
                  <span
                    className={`flex size-[6.8cqw] shrink-0 items-center justify-center rounded-full shadow-[0_0.5cqw_0.7cqw_#243f5620] ${icon}`}
                  >
                    <Icon aria-hidden="true" className="size-[4cqw]" strokeWidth={2.2} />
                  </span>
                  <div className="min-w-0">
                    <dt className="whitespace-nowrap text-[2.55cqw] font-bold leading-tight tracking-[-0.035em] text-[#090c34]">
                      {label}
                    </dt>
                    <dd className="mt-[0.3cqw] flex items-baseline gap-[1cqw] whitespace-nowrap">
                      <strong className="text-[4.6cqw] font-extrabold leading-none tracking-tight text-black">
                        {value}
                      </strong>
                      <span className="text-[3.4cqw] font-medium leading-none tracking-tight text-[#090c24]">
                        {value === 1 ? 'cuota' : 'cuotas'}
                      </span>
                    </dd>
                  </div>
                </div>
              ),
            )}
          </dl>

          <h4 id="auctionChoiceTitle" className="mt-[2.8cqw] flex items-center gap-[1.7cqw] whitespace-nowrap text-center text-[4cqw] font-bold leading-tight tracking-[-0.035em] text-[#0c51b6]">
            <span aria-hidden="true" className="h-[0.15cqw] min-w-0 flex-1 bg-[#82b4e5]" />
            Elige cómo continuar
            <span aria-hidden="true" className="h-[0.15cqw] min-w-0 flex-1 bg-[#82b4e5]" />
          </h4>

          <div aria-labelledby="auctionChoiceTitle" className="mt-[2.8cqw] pb-[1.2cqw]">
            <div className="relative">
              {renderOptionCard(options[0])}
              {showProrationOption && (
                <button
                  type="button"
                  data-auction-export-hide
                  aria-controls="prorationOption"
                  aria-expanded={showProration}
                  aria-label={showProration ? 'Ocultar prorrateo' : 'Mostrar prorrateo'}
                  onClick={() => setShowProration((visible) => !visible)}
                  className="absolute bottom-0 left-1/2 z-20 flex size-[3.8cqw] min-h-5 min-w-5 -translate-x-1/2 translate-y-1/2 items-center justify-center rounded-full border-[0.16cqw] border-[#08a544] bg-[#e7faed] text-[#087632] shadow-[0_0.25cqw_0.45cqw_#08763220] transition-colors hover:bg-[#d7f8e2] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#08a544]"
                >
                  <ChevronDown
                    aria-hidden="true"
                    className={`size-[2.6cqw] min-h-3 min-w-3 transition-transform ${showProration ? 'rotate-180' : ''}`}
                  />
                </button>
              )}
            </div>
            {showProrationOption && showProration ? (
              <div id="prorationOption" className="mt-[2.8cqw]">
                {renderOptionCard(options[1])}
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
