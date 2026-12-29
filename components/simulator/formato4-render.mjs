/**
 * FORMATO 4 — REMATE Y ULTIMAS CUOTAS
 * Módulo independiente para usar desde el proyecto existente.
 * NO incluye catálogo comercial: pasar los registros reales de la aplicación.
 */
const BASE = new URL('/assets/formato4/', window.location.origin);
export const REFERENCE_FIELDS = Object.freeze({
  certUsd:'$ 12,934.77',certPen:'S/ 44,625',startUsd:'$ 871.89',startPen:'S/ 3,008',
  remateFormula:'$ 261.37 × 12 cuotas',remateUsd:'$ 3,136.42',rematePen:'S/ 10,821',
  total:'60 cuotas',paid:'1',advance:'12',remaining:'47',
  shortCount:'47 cuotas',shortUsd:'$ 261.37',shortPen:'S/ 902',
  lowCount:'59 cuotas',lowUsd:'$ 208.21',lowPen:'S/ 718'
});
const integer=(n, name)=>{if(!Number.isFinite(n)||!Number.isInteger(n)||n<0)throw new RangeError(name+' debe ser entero no negativo.');return n;};
const number=(n,name)=>{if(typeof n!=='number'||!Number.isFinite(n)||n<0)throw new RangeError(name+' debe ser número no negativo y finito.');return n;};
const usdFmt=new Intl.NumberFormat('en-US',{minimumFractionDigits:2,maximumFractionDigits:2});
const penFmt=new Intl.NumberFormat('en-US',{minimumFractionDigits:0,maximumFractionDigits:0});
export const usd=n=>'$ '+usdFmt.format(n);
export const pen=n=>'S/ '+penFmt.format(n);
const quotaLabel=n=>n===1?'1 cuota':n+' cuotas';

/**
 * Adaptador normalizado. Todos los montos de entrada son USD en precisión
 * original de la app. No confundir capital de inicio con certificado.
 * @param {{id:string|number,certificateUsd:number,monthlyQuotaUsd:number,
 *   initialUsd?:number,enrollmentUsd?:number,totalQuotas:number,
 *   exchangeRate:number}} certificate
 * @param {{paid:number,advance:number}} counts
 * @param {{clamp?:boolean}} options
 */
export function computeFormat4(certificate, counts, {clamp=false}={}){
  if(!certificate)throw new TypeError('Debe seleccionar un certificado.');
  const certificateUsd=number(certificate.certificateUsd,'Certificado');
  const monthlyQuotaUsd=number(certificate.monthlyQuotaUsd,'Cuota');
  const total=integer(certificate.totalQuotas,'Total de cuotas');
  if(total===0)throw new RangeError('Total de cuotas debe ser mayor a cero.');
  const exchangeRate=number(certificate.exchangeRate,'Tipo de cambio');
  if(exchangeRate<=0)throw new RangeError('Tipo de cambio debe ser mayor a 0.');
  const initialUsd=certificate.initialUsd!==undefined && certificate.initialUsd!==null
    ? number(certificate.initialUsd,'Capital de inicio')
    : monthlyQuotaUsd+number(certificate.enrollmentUsd,'Inscripción');
  let paid=integer(counts.paid,'Cuotas abonadas'),advance=integer(counts.advance,'Cuotas a adelantar');
  if(clamp){paid=Math.min(paid,total);advance=Math.min(advance,total-paid);}
  if(paid+advance>total)throw new RangeError('Abonadas + a adelantar no pueden superar el total del plan.');
  const remaining=total-paid-advance;
  const remateUsd=advance*monthlyQuotaUsd;
  const shortCount=remaining;
  // Si no quedaran cuotas, ya no hay mensualidad por pagar.
  const shortUsd=shortCount>0?monthlyQuotaUsd:0;
  const lowCount=total-paid;
  const lowUsd=lowCount===0?0:monthlyQuotaUsd*remaining/lowCount;
  const result={certificateId:certificate.id,certificateUsd,monthlyQuotaUsd,initialUsd,
    paid,advance,remaining,total,remateUsd,shortCount,shortUsd,lowCount,lowUsd,exchangeRate};
  return {...result,fields:formatFields(result)};
}
export function formatFields(v){
  const s=x=>pen(x*v.exchangeRate);
  return {
    certUsd:usd(v.certificateUsd),certPen:s(v.certificateUsd),
    startUsd:usd(v.initialUsd),startPen:s(v.initialUsd),
    remateFormula:usd(v.monthlyQuotaUsd)+' × '+quotaLabel(v.advance),
    remateUsd:usd(v.remateUsd),rematePen:s(v.remateUsd),
    total:quotaLabel(v.total),paid:String(v.paid),advance:String(v.advance),remaining:String(v.remaining),
    shortCount:quotaLabel(v.shortCount),shortUsd:usd(v.shortUsd),shortPen:s(v.shortUsd),
    lowCount:quotaLabel(v.lowCount),lowUsd:usd(v.lowUsd),lowPen:s(v.lowUsd)
  };
}
/** A single shared store for both certificate selectors.
 * For React/Vue/etc, prefer the existing app's canonical selectedCertificateId.
 * This helper exists for vanilla JS demonstration and tests.
 */
export function createSelectionStore(records, initialId, initialCounts={paid:1,advance:12}){
  const byId=new Map(records.map(r=>[String(r.id),r]));
  if(byId.size!==records.length)throw new Error('IDs de certificado duplicados.');
  if(!byId.has(String(initialId)))throw new Error('Certificado inicial no encontrado.');
  const listeners=new Set();
  let id=String(initialId),counts={...initialCounts};
  function snapshot(){
    const v=computeFormat4(byId.get(id),counts,{clamp:true});
    counts={paid:v.paid,advance:v.advance};
    return v;
  }
  const publish=()=>{const s=snapshot(); for(const fn of listeners)fn(s);return s;};
  return {
    get:()=>snapshot(),
    setCertificateId(next){if(!byId.has(String(next)))throw new Error('Certificado no encontrado.');id=String(next);return publish();},
    setPaid(next){counts.paid=integer(next,'Cuotas abonadas');return publish();},
    setAdvance(next){counts.advance=integer(next,'Cuotas a adelantar');return publish();},
    subscribe(fn){listeners.add(fn);fn(snapshot());return()=>listeners.delete(fn);}
  };
}
function loadImage(url){return new Promise((resolve,reject)=>{const img=new Image();img.onload=()=>resolve(img);img.onerror=()=>reject(new Error('No se pudo cargar '+url));img.src=url;});}
let loadPromise;
export function loadFormat4Assets(){
  return loadPromise??=(async()=>{
    const [zonesR,reference,blank]=await Promise.all([
      fetch(new URL('zonas.json',BASE)),loadImage(new URL('assets/formato4-referencia.png',BASE)),
      loadImage(new URL('assets/formato4-base-sin-valores.png',BASE))
    ]);
    if(!zonesR.ok)throw new Error('No se pudo cargar zonas.json');
    const config=await zonesR.json();
    if(reference.naturalWidth!==config.canvas.width||reference.naturalHeight!==config.canvas.height)throw new Error('Dimensiones de referencia incorrectas.');
    const [reg,bold]=await Promise.all([
      new FontFace('Formato4Inter',`url("${new URL('fonts/Inter-Regular.ttf',BASE)}")`,{weight:'400'}).load(),
      new FontFace('Formato4Inter',`url("${new URL('fonts/Inter-Bold.ttf',BASE)}")`,{weight:'700'}).load()
    ]);
    document.fonts.add(reg);document.fonts.add(bold);
    return {config,reference,blank};
  })();
}
function fontString(z){return `${z.font==='bold'?700:400} ${z.fontSize}px Formato4Inter`;}
function drawDynamicText(ctx,z,text,referenceText,colors){
  ctx.save();
  ctx.beginPath();ctx.rect(z.x,z.y,z.w,z.h);ctx.clip();
  ctx.font=fontString(z);ctx.textBaseline='alphabetic';ctx.textAlign='left';
  const ref=ctx.measureText(referenceText),m=ctx.measureText(text);
  const wOf=t=>Math.max(1,t.actualBoundingBoxLeft+t.actualBoundingBoxRight);
  const hOf=t=>Math.max(1,t.actualBoundingBoxAscent+t.actualBoundingBoxDescent);
  // Calibración geométrica con las cajas de tinta medidas de la imagen.
  let sx=z.inkW/wOf(ref),sy=z.inkH/hOf(ref);
  const fitWidth=z.align==='center'?z.w-18:(z.x+z.w-z.inkX-6);
  sx=Math.min(sx,fitWidth/wOf(m));
  const baseline=z.inkY+ref.actualBoundingBoxAscent*sy;
  const left=z.align==='center'?z.centerX-wOf(m)*sx/2:z.inkX;
  ctx.translate(left,baseline);ctx.scale(sx,sy);
  ctx.fillStyle=colors[z.color];ctx.strokeStyle=colors[z.color];
  ctx.lineWidth=z.stroke||0;ctx.lineJoin='round';
  if(z.stroke)ctx.strokeText(text,m.actualBoundingBoxLeft,0);
  ctx.fillText(text,m.actualBoundingBoxLeft,0);
  ctx.restore();
}
function drawBar(ctx,z,calc,colors){
  const w=z.width,h=z.height,x=z.left,y=z.top,r=z.radius;
  ctx.save();
  ctx.beginPath();
  if(ctx.roundRect){ctx.roundRect(x,y,w,h,r);}else{
    ctx.moveTo(x+r,y);ctx.arcTo(x+w,y,x+w,y+h,r);ctx.arcTo(x+w,y+h,x,y+h,r);
    ctx.arcTo(x,y+h,x,y,r);ctx.arcTo(x,y,x+w,y,r);ctx.closePath();
  }
  ctx.clip();
  const x1=x+w*calc.paid/calc.total,x2=x+w*(calc.paid+calc.advance)/calc.total;
  ctx.fillStyle=colors.barRemaining;ctx.fillRect(x,y,w,h);
  ctx.fillStyle=colors.barPaid;ctx.fillRect(x,y,x1-x,h);
  ctx.fillStyle=colors.barAdvance;ctx.fillRect(x1,y,x2-x1,h);
  ctx.restore();
}
/**
 * Renders at 1024×1536 by default. Use scale=2 only for a 2048×3072 export;
 * original photo/text are raster (not newly vectorized). Static content is
 * never stretched disproportionately. Any field matching the reference is
 * retained pixel-for-pixel at scale=1.
 */
export async function renderFormat4(canvas,calc,{scale=1,preserveOriginalBar=false}={}){
  if(!(scale>0))throw new RangeError('scale inválido');
  return renderWithAssets(canvas,calc,await loadFormat4Assets(),{scale,preserveOriginalBar});
}
/** Render síncrono con recursos ya cargados (también probado en Canvas de Node). */
export function renderWithAssets(canvas,calc,{config,reference,blank},{scale=1,preserveOriginalBar=false}={}){
  if(!(scale>0))throw new RangeError('scale inválido');
  const {width,height}=config.canvas;
  canvas.width=Math.round(width*scale);canvas.height=Math.round(height*scale);
  const ctx=canvas.getContext('2d',{alpha:false});ctx.setTransform(scale,0,0,scale,0,0);
  ctx.drawImage(reference,0,0,width,height);
  const fields=calc.fields||formatFields(calc);
  for(const [key,z] of Object.entries(config.zones)){
    if(key==='bar'){
      if(preserveOriginalBar&&calc.paid===1&&calc.advance===12&&calc.remaining===47&&calc.total===60)continue;
      ctx.drawImage(blank,z.x,z.y,z.w,z.h,z.x,z.y,z.w,z.h);
      drawBar(ctx,z,calc,config.colors);
      continue;
    }
    if(fields[key]===undefined)throw new Error('Campo dinámico faltante: '+key);
    if(fields[key]===REFERENCE_FIELDS[key])continue;
    ctx.drawImage(blank,z.x,z.y,z.w,z.h,z.x,z.y,z.w,z.h);
    drawDynamicText(ctx,z,fields[key],REFERENCE_FIELDS[key],config.colors);
  }
  return canvas;
}
export function canvasToPngBlob(canvas){
  return new Promise((resolve,reject)=>canvas.toBlob(b=>b?resolve(b):reject(new Error('No se pudo exportar PNG')),'image/png'));
}
