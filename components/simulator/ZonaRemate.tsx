type Datos = {
  mes: number;
  cuotas: number;
  certificadoUSD: string;
  remateUSD: string;
  rematePEN: string;
  rotulo?: string;
};

const LED_SEGMENTS = 16;

function LedDial({ value, scale, centerX, color, unlitColor }: {
  value: number;
  scale: number;
  centerX: number;
  color: string;
  unlitColor: string;
}) {
  const centerY = 178;
  const litCount = Math.max(1, Math.ceil(Math.min(Math.max(value, 1), scale) / scale * LED_SEGMENTS));
  const segments = Array.from({ length: LED_SEGMENTS }, (_, index) => {
    const start = Math.PI + (index + 0.12) * Math.PI / LED_SEGMENTS;
    const end = Math.PI + (index + 0.88) * Math.PI / LED_SEGMENTS;
    const point = (radius: number, angle: number) => `${centerX + radius * Math.cos(angle)} ${centerY + radius * Math.sin(angle)}`;
    const path = `M ${point(89, start)} L ${point(105, start)} A 105 105 0 0 1 ${point(105, end)} L ${point(89, end)} A 89 89 0 0 0 ${point(89, start)} Z`;
    return { path, lit: index < litCount };
  });

  return (
    <g aria-hidden="true">
      <circle cx={centerX} cy={centerY} r="118" fill="none" stroke={color} strokeWidth="10" opacity=".7" filter="url(#remateLedGlow)" />
      <circle cx={centerX} cy={centerY} r="116" fill="#001733" stroke={color} strokeWidth="4" />
      {segments.map(({ path, lit }, index) => <path key={index} d={path} fill={lit ? color : unlitColor} />)}
    </g>
  );
}

export default function ZonaRemate({ mes, cuotas, certificadoUSD, remateUSD, rematePEN, rotulo = '¡ADJUDICADO!' }: Datos) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1120 460" width="100%" style={{ display: 'block', height: 'auto' }}
      aria-label={`${rotulo}. Mes de remate ${mes}. Cuotas a adelantar: ${cuotas}. Certificado ${certificadoUSD}. Monto del remate ${remateUSD}, ${rematePEN}.`}>
      <defs>
        <radialGradient id="remateCarGlow"><stop stopColor="#fff6bf" stopOpacity=".95" /><stop offset=".45" stopColor="#ffc14b" stopOpacity=".45" /><stop offset="1" stopColor="#ffb326" stopOpacity="0" /></radialGradient>
        <radialGradient id="remateBlueGlow"><stop stopColor="#42d9ff" stopOpacity=".6" /><stop offset="1" stopColor="#42d9ff" stopOpacity="0" /></radialGradient>
        <filter id="remateSoftGlow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="10" /></filter>
        <filter id="remateLedGlow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="5" /></filter>
      </defs>
      <g fontFamily="var(--font-geist-sans), Arial, sans-serif" textAnchor="middle" fontWeight="700">
        <image href="/assets/remate/sala-panoramica.png" width="1120" height="460" preserveAspectRatio="none" />
        <ellipse cx="560" cy="187" rx="252" ry="143" fill="url(#remateBlueGlow)" />
        <ellipse cx="560" cy="184" rx="188" ry="145" fill="url(#remateCarGlow)" />
        <g fill="#ffc54d" opacity=".6" filter="url(#remateSoftGlow)">
          {Array.from({ length: 15 }, (_, index) => {
            const angle = (203 + index * 9.5) * Math.PI / 180;
            const x = 560 + Math.cos(angle) * 178;
            const y = 187 + Math.sin(angle) * 178;
            return <path key={index} d={`M 560 187 L ${x - 6} ${y} L ${x + 6} ${y} Z`} />;
          })}
        </g>
        <g aria-hidden="true">
          {Array.from({ length: 48 }, (_, index) => {
            const fadeOut = (1 - index / 48) ** 2;
            const fadeIn = ((index + 1) / 48) ** 2;
            return <g key={index} fill="#fff">
              <rect x={index * 90 / 48} width={90 / 48} height="460" opacity={fadeOut} />
              <rect x={1030 + index * 90 / 48} width={90 / 48} height="460" opacity={fadeIn} />
              <rect y={index} width="1120" height="1" opacity={fadeOut} />
              <rect y={400 + index * 60 / 48} width="1120" height={60 / 48} opacity={fadeIn} />
            </g>;
          })}
        </g>
        <LedDial value={mes} scale={24} centerX={210} color="#05d8f5" unlitColor="#0a354c" />
        <LedDial value={cuotas} scale={30} centerX={910} color="#ffad12" unlitColor="#4a2d0d" />
        <g fill="white" fontSize="25" fontWeight="600">
          <text x="210" y="142">Mes de</text><text x="210" y="169">remate</text>
          <text x="210" y="231" fontSize="34" fontWeight="700">Mes<tspan dx="8" fontSize="65" fontWeight="800">{mes}</tspan></text>
          <text x="910" y="137">Cuotas a</text><text x="910" y="164">adelantar</text>
          <text x="910" y="231" fontSize="65" fontWeight="800">{cuotas}</text>
          <text x="910" y="261" fontSize="28">{cuotas === 1 ? 'cuota' : 'cuotas'}</text>
        </g>
        <image href="/assets/remate/pincel.png" x="370" y="9" width="380" height="72" />
        <text x="560" y="56" transform="rotate(-4 560 45)" fill="#08245B" fontSize="35" fontStyle="italic" fontWeight="900">{rotulo}</text>
        <image href="/assets/remate/halos.png" x="326" y="126" width="468" height="147" />
        <image href="/assets/remate/suv.png" x="369" y="84" width="382" height="172" preserveAspectRatio="xMidYMax meet" />
        <image href="/assets/remate/cinta.png" x="322" y="266" width="476" height="56" />
        <text x="560" y="303" fontSize="29" fontWeight="600" fill="#071637">Certificado<tspan dx="9" fontSize={certificadoUSD.length > 10 ? 30 : 34} fontWeight="800">{certificadoUSD}</tspan></text>
        <rect x="200" y="338" width="720" height="114" rx="24" fill="#16477a" opacity=".08" />
        <rect x="200" y="335" width="720" height="114" rx="24" fill="white" stroke="#c9e6f7" strokeWidth="1.5" />
        <image href="/assets/remate/bolsa.png" x="239" y="356" width="72" height="72" />
        <g fill="#101828" fontSize="30" textAnchor="start" fontWeight="600">
          <text x="331" y="386">Monto del</text><text x="331" y="420">remate</text>
        </g>
        <text x="717" y="393" fill="#0054e8" fontWeight="800" fontSize={remateUSD.length > 10 ? 46 : 56}>{remateUSD}</text>
        <text x="717" y="432" fill="#475569" fontWeight="500" fontSize="34">{rematePEN}</text>
      </g>
    </svg>
  );
}
