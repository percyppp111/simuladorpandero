# Contexto del proyecto

## Estado actual

- Aplicación web de una sola página para simular planes Pandero y preparar propuestas comerciales.
- Rama observada: `main`, sincronizada con `origin/main` y sin cambios previos al crear este documento.
- Último commit observado: `d568b50` (`Actualizar resumen del plan directo C4`).
- Desarrollo local: `npm run dev`, normalmente en `http://localhost:3000/`.
- No hay base de datos ni bucket configurados: `.openai/hosting.json` tiene `d1: null` y `r2: null`.
- La información se mantiene en estado React; no existe persistencia entre recargas.

## Stack y arquitectura

- React 19 + TypeScript estricto.
- API compatible con Next (`app/`, `next/image`, `next/font`) ejecutada con vinext y Vite 8.
- Tailwind CSS 4, shadcn/base-nova y Lucide Icons.
- Plugin de Sites y adaptador Cloudflare presentes en `vite.config.ts`.
- `html-to-image` se usa para construir las exportaciones PNG.

### Archivos principales

- `app/page.tsx`: estado global de la pantalla, controles, cálculos derivados, presentación, línea de tiempo, gestos, comparación y descargas.
- `lib/simulator.ts`: certificados, límites, formateo y fórmulas puras.
- `components/simulator/auction-sections.tsx`: lámina de remate/plan directo, controles de remate y alternativas de pago.
- `app/globals.css`: tema, tokens globales y utilidades de componentes.
- `app/layout.tsx`: metadatos, idioma español y fuentes Geist.
- `components/ui/`: componentes shadcn reutilizables; la mayoría no contiene lógica del simulador.
- `public/assets/`: logotipo, láminas informativas e imágenes de las vistas de financiamiento/remate.
- `reference/remate-ui-reference.png`: referencia visual.
- `vite.config.ts`: vinext, Tailwind, Sites, Cloudflare y polling de HMR dentro del sandbox de Codex.

## Funcionalidades implementadas

- Selector entre `Seminuevo C9` y `Pandero Ya C4`, cada uno con su catálogo de certificados.
- Selección de certificado, avance de grupo (1–20), inscripción, tipo de cambio, asesor, teléfono y cliente.
- Inscripción configurable: descuento del 20% sobre la opción 4%, o tasas de 4%, 4.5%, 5% y 6%.
- En C9, el botón `DESCUENTO` selecciona 4% y muestra en la lámina la comparación visual entre inscripción de 5% tachada y 4% vigente; cambiar la inscripción manualmente oculta la comparación.
- C9 permite administración de 18% o 21%; C4 utiliza 25% fijo.
- Ocho vistas: Beneficios, Certificados, Sorteo y Remate, Plan de Financiamiento, Remate/Plan Directo, Catálogo SUV, Aplicación Pandero y Cómo ingresar.
- Catálogo SUV: selecciona entre 12 láminas estáticas de `public/assets/catalogo-suv/` por el importe USD más cercano al certificado activo de C9 o C4; si coincide, muestra esa lámina.
- Navegación de vistas por pestañas, teclado y gesto horizontal en pantalla táctil.
- Láminas ampliadas en pantallas táctiles tipo iPad.
- Resumen de financiamiento con importes USD/PEN, datos del asesor/cliente y fecha local de Lima.
- La cuota mensual de la lámina indica la administración anual equivalente: 3.6% o 4.2% en C9 y 5.0% en C4.
- Simulación de remate con mes, cuotas adelantadas, capital, cuotas pagadas/restantes y dos alternativas de continuidad para C9.
- C9 permite elegir bajo Datos de la propuesta entre Formato 1 (predeterminado), Formato 2 clásico y Formato 3; la descarga PNG usa el formato visible y los tres comparten los cálculos.
- El Formato 3 usa `public/assets/formato3-base-sin-valores.png` (1200 × 1658) y superpone ocho valores SVG en `components/simulator/RemateFormato3.tsx`. Mes y cuotas se eligen sobre la lámina con listas desplegables; inicio, remate y certificado provienen de los cálculos y la selección existentes.
- El Formato 1 de C9 usa la base y las fuentes locales de `public/assets/formato1-remate/` (972 × 1619) y `components/simulator/formato1-render.ts` para pintar 15 valores calculados en canvas a resolución nativa. Mes, cuotas y certificado adjudicado se eligen sobre la lámina; el certificado comparte el estado del selector principal. Ingreso inicial, remate, restantes y opciones A/B reciben los cálculos existentes. Su PNG se descarga directamente desde el canvas.
- El Formato 4 de C9 usa la imagen y fuentes del paquete en `public/assets/formato4/`, con renderer en `components/simulator/formato4-render.mjs`. El certificado comparte estado con el selector principal; abonadas y a adelantar tienen un estado propio del formato, limitado a 60 cuotas. Su cálculo en `lib/simulator.ts` reutiliza el prorrateo existente. Se exporta el canvas a 1024 × 1536 px.
- C4 se presenta como `Pandero YA | Plan Directo`, con 24 cuotas para adjudicación directa y sin opción de prorrateo.
- Línea de tiempo responsive con segmentos de avance, pagadas, restantes y adelantadas. Admite arrastre con puntero y flechas del teclado.
- Descarga en PNG de las láminas de financiamiento y remate. La captura conserva fuentes y tamaños fraccionarios y escala a 1200 px de ancho.
- La tabla responsive para comparar hasta tres escenarios y eliminar/renombrar opciones está renderizada condicionalmente.

## Lógica y fórmulas

Constantes principales:

- Plazo base: `60` meses.
- Avance de grupo: `1..20`; avance efectivo en la línea: `avanceGrupo - 1`.
- Mes de remate: `1..23`.
- Tipo de cambio inicial: `3.45` PEN/USD.
- IGV aplicado a inscripción y administración: factor `1.18`.

Fórmulas de `lib/simulator.ts`:

- Inscripción USD: `certificado × tasaInscripción × 1.18 × (1 - descuento)`.
- Plazo según avance: `60 - avanceGrupo + 1`.
- Cuota mensual USD: `certificado × (1 + tasaAdministración × 1.18) / plazo`.
- Ingreso total C9: `inscripción + una cuota mensual`.
- Conversión a PEN: `importeUSD × tipoCambio`.
- C9:
  - `avance = avanceGrupo - 1`.
  - `pagadas = mesRemate`, limitado a 1–23.
  - `adelantadas` se limita a `1..(60 - avance - pagadas)`.
  - `restantes = 60 - avance - pagadas - adelantadas`.
  - `capitalRemate = cuotaMensual × adelantadas`.
- Prorrateo C9:
  - `restantes = max(plazo - mesRemate - adelantadas, 0)`.
  - `divisor = max(plazo - mesRemate, 1)`.
  - `cuotaProrrateada = restantes × cuotaMensual / divisor`.
- C4:
  - Cuota calculada sobre 60 meses y administración fija de 25%.
  - Ingreso total: `inscripción + avanceGrupo × cuotaMensual`.
  - Objetivo de adjudicación: `24 - avanceGrupo + 1`.
  - Se mantiene `mesRemate + cuotasAdelantadas = objetivo`.
  - Restantes mostradas: `60 - 24 = 36`.
  - Pagadas del resumen directo: `avanceGrupo + mesRemate - 1`.
  - El plazo mostrado en el resumen de financiamiento sigue siendo dinámico: `60 - avanceGrupo + 1`.

## Decisiones de diseño y comportamiento

- Mobile-first, ancho máximo aproximado de 66 rem en escritorio.
- Las láminas principales usan container queries y `cqw` para escalar de forma proporcional y exportarse con fidelidad.
- La ampliación para iPad afecta solo a la visualización; las descargas PNG conservan 1200 px de ancho.
- Al cambiar de vista, solo se desplaza horizontalmente la barra de pestañas; la página conserva su posición vertical.
- En segmentos estrechos, la etiqueta se reduce al número o se mueve a tarjetas auxiliares según medidas obtenidas con `ResizeObserver`.
- En C4 se oculta el control final independiente de la línea de tiempo porque mes y adelanto están vinculados al total directo.
- Cambiar el avance de C4 reinicia el mes a 1 y recalcula las cuotas adelantadas.
- Los importes se formatean con dos decimales; USD usa `en-US` y PEN el prefijo `S/`.
- La fecha se fija al montar la página y se formatea en `America/Lima`.

## Últimas modificaciones observadas

1. `d568b50`: el resumen C4 pasó a mostrar el plan directo, pagadas acumuladas, título/subtítulo específicos y `Adelanto de cuotas`.
2. `0c20178`: el resumen de financiamiento C4 muestra plazo dinámico por avance, aunque la cuota se sigue calculando sobre 60 meses.
3. `7f88d57` / `6c25ed0`: se añadió/corrigió el catálogo C4, el mes máximo de remate subió a 23 y C4 vinculó mes + adelanto; se ocultó el prorrateo.
4. `beb052f`: corrección relacionada con la dependencia `html-to-image`.

## Tareas pendientes o riesgos conocidos

- La estructura para guardar y comparar tres escenarios existe, pero no hay una acción que agregue elementos a `savedScenarios`; por ello la tabla de comparación no es accesible en el flujo actual.
- No se encontraron pruebas automatizadas. Los cálculos y las interacciones dependen de validación manual, lint y build.
- `app/page.tsx` concentra más de 2,000 líneas; una futura refactorización podría separar controles, láminas, exportación y línea de tiempo, conservando comportamiento y aspecto.
- Validar manualmente las exportaciones PNG después de cambios en fuentes, imágenes, `cqw` o estructura de las láminas.
- Confirmar con el responsable de negocio cualquier modificación futura de certificados, tasas, límites o reglas C4; el código actual es la fuente de verdad observada.
