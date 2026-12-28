// Formato 1 · Remate y últimas cuotas.
// Este módulo solo presenta valores existentes. No contiene fórmulas financieras.
export type DatosFormato1 = {
  capitalInicioPen: number; capitalInicioUsd: number;
  rematePen: number; remateUsd: number;
  certificadoPen: number; certificadoUsd: number;
  mesRemate: number; cuotasAdelantar: number; cuotasRestantes: number;
  cuotasMenorPlazo: number; cuotaMenorPlazoPen: number; cuotaMenorPlazoUsd: number;
  cuotasMenorCuota: number; cuotaMenorCuotaPen: number; cuotaMenorCuotaUsd: number;
};
type Campo = keyof DatosFormato1;
type Rect = { x:number; y:number; width:number; height:number };
type Zona = {
  id:Campo; label:string; sample:string; ink:Rect; mask:Rect;
  color:string; align:'center'|'left'; anchorX:number; maxWidth:number;
  fontFamily:string; fontWeight:number; fontPxApprox:number; strokePx:number;
  source:string; editable:boolean;
};
type Config = {
  version:number; width:number; height:number; base:string; reference:string;
  mask:string; fonts:{family:string;weight:number;file:string}[];
  fontNote:string; selects:Record<'mesRemate'|'cuotasAdelantar',Rect&{label:string}>;
  zones:Zona[];
};

// Mapa generado desde formato1-zonas.json. Conservar ambos sincronizados.
export const FORMATO1: Config = {
  "version": 1,
  "width": 972,
  "height": 1619,
  "base": "formato1-base-sin-valores.png",
  "reference": "formato1-referencia.png",
  "mask": "formato1-mascara.png",
  "fonts": [
    {
      "family": "Roboto Formato 1",
      "weight": 700,
      "file": "fonts/Roboto-Bold.ttf"
    },
    {
      "family": "Open Sans Formato 1",
      "weight": 800,
      "file": "fonts/OpenSans-ExtraBold.ttf"
    }
  ],
  "fontNote": "Roboto Bold para montos y duraciones; Open Sans ExtraBold para métricas. Aproximaciones calibradas sobre la referencia rasterizada.",
  "selects": {
    "mesRemate": {
      "x": 30,
      "y": 1030,
      "width": 311,
      "height": 143,
      "label": "Mes de remate"
    },
    "cuotasAdelantar": {
      "x": 344,
      "y": 1030,
      "width": 297,
      "height": 143,
      "label": "Cuotas a adelantar"
    }
  },
  "zones": [
    {
      "id": "capitalInicioPen",
      "label": "Capital de inicio · soles",
      "sample": "S/ 3,008",
      "ink": {
        "x": 608,
        "y": 244,
        "width": 250,
        "height": 56
      },
      "mask": {
        "x": 601,
        "y": 237,
        "width": 264,
        "height": 70
      },
      "color": "#FAFCFF",
      "align": "center",
      "maxWidth": 392,
      "source": "capitalInicioPen",
      "editable": false,
      "fontFamily": "Roboto Formato 1",
      "fontWeight": 700,
      "anchorX": 733,
      "fontPxApprox": 67,
      "strokePx": 0.25
    },
    {
      "id": "capitalInicioUsd",
      "label": "Capital de inicio · dólares",
      "sample": "USD 871.89",
      "ink": {
        "x": 632,
        "y": 320,
        "width": 193,
        "height": 27
      },
      "mask": {
        "x": 625,
        "y": 313,
        "width": 207,
        "height": 41
      },
      "color": "#0B1020",
      "align": "center",
      "maxWidth": 392,
      "source": "capitalInicioUsd",
      "editable": false,
      "fontFamily": "Roboto Formato 1",
      "fontWeight": 700,
      "anchorX": 728.5,
      "fontPxApprox": 36,
      "strokePx": 0
    },
    {
      "id": "rematePen",
      "label": "Monto de remate · soles",
      "sample": "S/ 10,821",
      "ink": {
        "x": 104,
        "y": 508,
        "width": 275,
        "height": 55
      },
      "mask": {
        "x": 97,
        "y": 501,
        "width": 289,
        "height": 69
      },
      "color": "#FAFCFF",
      "align": "center",
      "maxWidth": 400,
      "source": "rematePen",
      "editable": false,
      "fontFamily": "Roboto Formato 1",
      "fontWeight": 700,
      "anchorX": 241.5,
      "fontPxApprox": 65,
      "strokePx": 1.15
    },
    {
      "id": "remateUsd",
      "label": "Monto de remate · dólares",
      "sample": "USD 3,136.42",
      "ink": {
        "x": 118,
        "y": 591,
        "width": 237,
        "height": 35
      },
      "mask": {
        "x": 111,
        "y": 584,
        "width": 251,
        "height": 49
      },
      "color": "#0B1020",
      "align": "center",
      "maxWidth": 400,
      "source": "remateUsd",
      "editable": false,
      "fontFamily": "Roboto Formato 1",
      "fontWeight": 700,
      "anchorX": 236.5,
      "fontPxApprox": 42,
      "strokePx": 0.35
    },
    {
      "id": "certificadoPen",
      "label": "Certificado · soles",
      "sample": "S/ 44,624.96",
      "ink": {
        "x": 557,
        "y": 509,
        "width": 363,
        "height": 54
      },
      "mask": {
        "x": 550,
        "y": 502,
        "width": 377,
        "height": 68
      },
      "color": "#FAFCFF",
      "align": "center",
      "maxWidth": 400,
      "source": "certificadoPen",
      "editable": false,
      "fontFamily": "Roboto Formato 1",
      "fontWeight": 700,
      "anchorX": 738.5,
      "fontPxApprox": 64,
      "strokePx": 1.25
    },
    {
      "id": "certificadoUsd",
      "label": "Certificado · dólares",
      "sample": "USD 12,934.77",
      "ink": {
        "x": 602,
        "y": 591,
        "width": 264,
        "height": 35
      },
      "mask": {
        "x": 595,
        "y": 584,
        "width": 278,
        "height": 49
      },
      "color": "#0B1020",
      "align": "center",
      "maxWidth": 400,
      "source": "certificadoUsd",
      "editable": false,
      "fontFamily": "Roboto Formato 1",
      "fontWeight": 700,
      "anchorX": 734,
      "fontPxApprox": 42,
      "strokePx": 0.4
    },
    {
      "id": "mesRemate",
      "label": "Mes de remate",
      "sample": "01",
      "ink": {
        "x": 182,
        "y": 1100,
        "width": 75,
        "height": 48
      },
      "mask": {
        "x": 175,
        "y": 1093,
        "width": 89,
        "height": 62
      },
      "color": "#075BA6",
      "align": "center",
      "maxWidth": 108,
      "source": "mesRemate",
      "editable": true,
      "fontFamily": "Open Sans Formato 1",
      "fontWeight": 800,
      "anchorX": 219.5,
      "fontPxApprox": 64,
      "strokePx": 0
    },
    {
      "id": "cuotasAdelantar",
      "label": "Cuotas a adelantar",
      "sample": "12",
      "ink": {
        "x": 487,
        "y": 1103,
        "width": 70,
        "height": 48
      },
      "mask": {
        "x": 480,
        "y": 1096,
        "width": 84,
        "height": 62
      },
      "color": "#075BA6",
      "align": "center",
      "maxWidth": 108,
      "source": "cuotasAdelantar",
      "editable": true,
      "fontFamily": "Open Sans Formato 1",
      "fontWeight": 800,
      "anchorX": 522,
      "fontPxApprox": 64,
      "strokePx": 0
    },
    {
      "id": "cuotasRestantes",
      "label": "Cuotas restantes",
      "sample": "47",
      "ink": {
        "x": 788,
        "y": 1105,
        "width": 81,
        "height": 48
      },
      "mask": {
        "x": 781,
        "y": 1098,
        "width": 95,
        "height": 62
      },
      "color": "#075BA6",
      "align": "center",
      "maxWidth": 114,
      "source": "cuotasRestantes",
      "editable": false,
      "fontFamily": "Open Sans Formato 1",
      "fontWeight": 800,
      "anchorX": 828.5,
      "fontPxApprox": 64,
      "strokePx": 0
    },
    {
      "id": "cuotasMenorPlazo",
      "label": "Menor plazo · número de cuotas",
      "sample": "47 cuotas",
      "ink": {
        "x": 329,
        "y": 1375,
        "width": 215,
        "height": 37
      },
      "mask": {
        "x": 322,
        "y": 1368,
        "width": 229,
        "height": 51
      },
      "color": "#0B1020",
      "align": "center",
      "maxWidth": 282,
      "source": "cuotasMenorPlazo",
      "editable": false,
      "fontFamily": "Roboto Formato 1",
      "fontWeight": 700,
      "anchorX": 436.5,
      "fontPxApprox": 50,
      "strokePx": 1
    },
    {
      "id": "cuotaMenorPlazoPen",
      "label": "Menor plazo · cuota en soles",
      "sample": "S/ 902 al mes",
      "ink": {
        "x": 614,
        "y": 1351,
        "width": 308,
        "height": 44
      },
      "mask": {
        "x": 607,
        "y": 1344,
        "width": 322,
        "height": 58
      },
      "color": "#075BA6",
      "align": "left",
      "maxWidth": 318,
      "source": "cuotaMenorPlazoPen",
      "editable": false,
      "fontFamily": "Roboto Formato 1",
      "fontWeight": 700,
      "anchorX": 614,
      "fontPxApprox": 59,
      "strokePx": 0.2
    },
    {
      "id": "cuotaMenorPlazoUsd",
      "label": "Menor plazo · cuota en dólares",
      "sample": "USD 261.37",
      "ink": {
        "x": 615,
        "y": 1408,
        "width": 190,
        "height": 28
      },
      "mask": {
        "x": 608,
        "y": 1401,
        "width": 204,
        "height": 42
      },
      "color": "#0B1020",
      "align": "left",
      "maxWidth": 317,
      "source": "cuotaMenorPlazoUsd",
      "editable": false,
      "fontFamily": "Roboto Formato 1",
      "fontWeight": 700,
      "anchorX": 614,
      "fontPxApprox": 37,
      "strokePx": 0.45
    },
    {
      "id": "cuotasMenorCuota",
      "label": "Menor cuota · número de cuotas",
      "sample": "59 cuotas",
      "ink": {
        "x": 329,
        "y": 1502,
        "width": 219,
        "height": 40
      },
      "mask": {
        "x": 322,
        "y": 1495,
        "width": 233,
        "height": 54
      },
      "color": "#0B1020",
      "align": "center",
      "maxWidth": 282,
      "source": "cuotasMenorCuota",
      "editable": false,
      "fontFamily": "Roboto Formato 1",
      "fontWeight": 700,
      "anchorX": 438.5,
      "fontPxApprox": 54,
      "strokePx": 1
    },
    {
      "id": "cuotaMenorCuotaPen",
      "label": "Menor cuota · cuota prorrateada en soles",
      "sample": "S/ 718 al mes",
      "ink": {
        "x": 614,
        "y": 1480,
        "width": 309,
        "height": 44
      },
      "mask": {
        "x": 607,
        "y": 1473,
        "width": 323,
        "height": 58
      },
      "color": "#075BA6",
      "align": "left",
      "maxWidth": 318,
      "source": "cuotaMenorCuotaPen",
      "editable": false,
      "fontFamily": "Roboto Formato 1",
      "fontWeight": 700,
      "anchorX": 614,
      "fontPxApprox": 59,
      "strokePx": 0.2
    },
    {
      "id": "cuotaMenorCuotaUsd",
      "label": "Menor cuota · cuota prorrateada en dólares",
      "sample": "USD 208.21",
      "ink": {
        "x": 615,
        "y": 1538,
        "width": 191,
        "height": 29
      },
      "mask": {
        "x": 608,
        "y": 1531,
        "width": 205,
        "height": 43
      },
      "color": "#0B1020",
      "align": "left",
      "maxWidth": 317,
      "source": "cuotaMenorCuotaUsd",
      "editable": false,
      "fontFamily": "Roboto Formato 1",
      "fontWeight": 700,
      "anchorX": 614,
      "fontPxApprox": 39,
      "strokePx": 0.45
    }
  ]
};

export const CAMPOS_EDITABLES = ['mesRemate','cuotasAdelantar'] as const;
const numero = (v:number, decimales:number) => {
  if(typeof v !== 'number' || !Number.isFinite(v) || v < 0)
    throw new Error('Formato 1: faltan valores válidos del simulador.');
  return new Intl.NumberFormat('en-US',{
    minimumFractionDigits:decimales,maximumFractionDigits:decimales,
    useGrouping:true
  }).format(v);
};
const entero=(v:number)=>{
  if(!Number.isInteger(v)||v<0)throw new Error('Formato 1: las cuotas/mes deben ser enteros no negativos.');
  return String(v);
};
const pen=(v:number,dec=0)=>'S/ '+numero(v,dec);
const usd=(v:number)=>'USD '+numero(v,2);

export function formato1Textos(d:DatosFormato1):Record<Campo,string>{
  if(!Number.isInteger(d.mesRemate)||d.mesRemate<1)throw new Error('Formato 1: mes de remate inválido.');
  return {
    capitalInicioPen:pen(d.capitalInicioPen),
    capitalInicioUsd:usd(d.capitalInicioUsd),
    rematePen:pen(d.rematePen),
    remateUsd:usd(d.remateUsd),
    certificadoPen:pen(d.certificadoPen,2),
    certificadoUsd:usd(d.certificadoUsd),
    mesRemate:entero(d.mesRemate).padStart(2,'0'),
    cuotasAdelantar:entero(d.cuotasAdelantar),
    cuotasRestantes:entero(d.cuotasRestantes),
    cuotasMenorPlazo:entero(d.cuotasMenorPlazo)+(d.cuotasMenorPlazo===1?' cuota':' cuotas'),
    cuotaMenorPlazoPen:pen(d.cuotaMenorPlazoPen)+' al mes',
    cuotaMenorPlazoUsd:usd(d.cuotaMenorPlazoUsd),
    cuotasMenorCuota:entero(d.cuotasMenorCuota)+(d.cuotasMenorCuota===1?' cuota':' cuotas'),
    cuotaMenorCuotaPen:pen(d.cuotaMenorCuotaPen)+' al mes',
    cuotaMenorCuotaUsd:usd(d.cuotaMenorCuotaUsd),
  };
}

export type AssetsFormato1 = { base:HTMLImageElement; referencia:HTMLImageElement };
const cached = new Map<string,Promise<AssetsFormato1>>();
function cargarImagen(url:string):Promise<HTMLImageElement>{
  return new Promise((resolve,reject)=>{
    const img=new Image();
    img.onload=()=>resolve(img);
    img.onerror=()=>reject(new Error('No se pudo cargar el recurso Formato 1: '+url));
    img.src=url;
  });
}
export function cargarFormato1(assetRoot='/assets/formato1-remate/'):Promise<AssetsFormato1>{
  const root=assetRoot.endsWith('/')?assetRoot:assetRoot+'/';
  const prior=cached.get(root);
  if(prior)return prior;
  const loading=(async()=>{
    if(typeof document==='undefined')throw new Error('Formato 1 se renderiza en el cliente.');
    await Promise.all(FORMATO1.fonts.map(async f=>{
      // El archivo de fuente es local: evita cambios tipográficos entre equipos.
      const face=new FontFace(f.family,'url("'+root+f.file+'")',{weight:String(f.weight)});
      await face.load();
      document.fonts.add(face);
    }));
    await document.fonts.ready;
    const [base,referencia]=await Promise.all([
      cargarImagen(root+FORMATO1.base),cargarImagen(root+FORMATO1.reference)
    ]);
    if(base.naturalWidth!==FORMATO1.width||base.naturalHeight!==FORMATO1.height||
       referencia.naturalWidth!==FORMATO1.width||referencia.naturalHeight!==FORMATO1.height)
      throw new Error('Formato 1: dimensiones de recursos incorrectas.');
    return {base,referencia};
  })();
  cached.set(root,loading);
  loading.catch(()=>cached.delete(root));
  return loading;
}
function obtenerMetricas(ctx:CanvasRenderingContext2D,texto:string,fontSize:number,z:Zona){
  ctx.font=z.fontWeight+' '+fontSize+'px "'+z.fontFamily+'"';
  return ctx.measureText(texto);
}
function ancho(m:TextMetrics){return m.actualBoundingBoxLeft+m.actualBoundingBoxRight}
function alto(m:TextMetrics){return m.actualBoundingBoxAscent+m.actualBoundingBoxDescent}

/** Dibuja en coordenadas nativas. El ajuste se calibra sobre el ejemplo rasterizado;
 * no impone ese ejemplo como valor: solo usa sus dimensiones tipográficas. */
function dibujarCampo(ctx:CanvasRenderingContext2D,texto:string,z:Zona){
  ctx.save();
  ctx.textAlign='left';ctx.textBaseline='alphabetic';
  let ref=obtenerMetricas(ctx,z.sample,100,z);
  const refHeight=alto(ref)||75;
  let px=100*z.ink.height/refHeight;
  ref=obtenerMetricas(ctx,z.sample,px,z);
  let m=obtenerMetricas(ctx,texto,px,z);
  // Los valores largos reducen la fuente; los glifos conservan su proporción.
  const fit=Math.min(1,z.maxWidth/((ancho(m)||m.width||1)+z.strokePx));
  if(fit<1){px*=fit;m=obtenerMetricas(ctx,texto,px,z);}
  const baseline=z.ink.y+(z.ink.height-(alto(m)||px*.75))/2+m.actualBoundingBoxAscent;
  const left=z.align==='center'?z.anchorX-ancho(m)/2:z.anchorX;
  // Compensa sidebearing de la fuente para alinear la tinta visible con la referencia.
  const origin=left+m.actualBoundingBoxLeft;
  ctx.translate(origin,baseline);
  ctx.fillStyle=z.color;ctx.strokeStyle=z.color;ctx.lineJoin='round';ctx.lineCap='round';
  if(z.strokePx>0){ctx.lineWidth=z.strokePx*fit;ctx.strokeText(texto,0,0);}
  ctx.fillText(texto,0,0);
  ctx.restore();
}

/**
 * Exportación y previsualización usan la misma imagen. Los 15 campos SIEMPRE se toman
 * del objeto d. Cuando un string calculado coincide exactamente con el ejemplo,
 * se reutiliza su recorte original como optimización visual, nunca como dato de cálculo.
 * Puedes deshabilitar esa optimización para forzar todos los glifos dinámicos.
 */
export function dibujarFormato1(canvas:HTMLCanvasElement,assets:AssetsFormato1,d:DatosFormato1,
  opciones:{scale?:number;conservarGlifosCoincidentes?:boolean}={}){
  const texts=formato1Textos(d);
  const scale=opciones.scale??1;
  if(!Number.isFinite(scale)||scale<=0||scale>3)throw new Error('Escala no válida.');
  canvas.width=Math.round(FORMATO1.width*scale);
  canvas.height=Math.round(FORMATO1.height*scale);
  const ctx=canvas.getContext('2d');if(!ctx)throw new Error('Canvas 2D no disponible.');
  ctx.scale(canvas.width/FORMATO1.width,canvas.height/FORMATO1.height);
  ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';
  ctx.drawImage(assets.base,0,0,FORMATO1.width,FORMATO1.height);
  for(const z of FORMATO1.zones){
    const text=texts[z.id];
    if(opciones.conservarGlifosCoincidentes!==false&&text===z.sample){
      const r=z.mask;
      ctx.drawImage(assets.referencia,r.x,r.y,r.width,r.height,r.x,r.y,r.width,r.height);
    }else dibujarCampo(ctx,text,z);
  }
  return texts;
}

export async function exportarFormato1(datos:DatosFormato1,assetRoot='/assets/formato1-remate/',scale=1):Promise<Blob>{
  const canvas=document.createElement('canvas');
  const assets=await cargarFormato1(assetRoot);
  dibujarFormato1(canvas,assets,datos,{scale});
  return new Promise((resolve,reject)=>canvas.toBlob(blob=>blob?resolve(blob):reject(new Error('No se pudo crear PNG.')),'image/png'));
}
