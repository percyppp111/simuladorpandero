# Instrucciones permanentes del proyecto

## Objetivo

Mantener y evolucionar el simulador comercial de Pandero sin alterar cálculos, contenido ni diseño fuera del alcance solicitado. Antes de editar, leer este archivo y `PROJECT_CONTEXT.md`.

## Reglas de desarrollo

- Trabajar con TypeScript estricto, React 19, vinext/Vite y Tailwind CSS 4; conservar los alias `@/*`.
- Centralizar constantes, catálogos y fórmulas de negocio en `lib/simulator.ts`. Evitar duplicar lógica financiera en componentes.
- Mantener `app/page.tsx` como componente cliente mientras dependa de estado, DOM, descargas y gestos. Extraer componentes solo cuando reduzca complejidad sin cambiar el resultado visual.
- Conservar accesibilidad: etiquetas asociadas, navegación por teclado, estados ARIA, foco visible y textos alternativos.
- Mantener sincronizados los controles equivalentes: selectores, línea de tiempo, arrastre, teclado y programa activo.
- Preservar los límites numéricos y normalizar entradas antes de calcular. No cambiar certificados, tasas, asesores ni fórmulas sin una instrucción explícita.
- Para cambios de lógica, comprobar al menos C9 y C4, valores mínimos/máximos, cambio de programa y conversión USD/PEN.
- Para cambios visuales, comprobar móvil y escritorio, las siete vistas, la línea de tiempo y las dos exportaciones PNG.
- Usar `npm run lint` y `npm run build` tras cambios relevantes. No corregir advertencias o archivos ajenos al alcance sin autorización.
- No añadir dependencias salvo necesidad clara y autorización del usuario.
- No ejecutar commits, push, pull requests ni deploy salvo petición explícita.
- No modificar `.openai/hosting.json` ni configuración de Cloudflare salvo petición explícita.

## Reglas de diseño

- Conservar la identidad visual Pandero: azules/celestes predominantes, tarjetas blancas, gradientes, bordes redondeados, sombras suaves y tipografía Geist.
- Mantener el diseño responsive y compacto; evitar desbordes en importes, selectores y resúmenes.
- Las láminas exportables usan unidades relativas al contenedor (`cqw`) para conservar proporciones. No sustituirlas por tamaños fijos sin validar la exportación a 1200 px.
- Reutilizar los recursos existentes de `public/assets`; no reemplazar imágenes ni logotipo sin aprobación.
- No cambiar textos comerciales, nombres de programas o jerarquía visual por iniciativa propia.
- Mantener paridad entre la vista en pantalla y los PNG descargados.

## Restricciones y preferencias

- Idioma de interfaz y documentación: español.
- Zona horaria de la propuesta: `America/Lima`; formato de fecha `es-PE`.
- Moneda base: USD; conversión referencial a PEN con dos decimales.
- Programas actuales: Seminuevo C9 y Pandero Ya C4.
- Máximo de escenarios previsto: tres (`Opción A`, `Opción B`, `Opción C`).
- Hacer cambios pequeños, localizados y reversibles. Preservar cambios existentes del usuario.
- No alterar funcionamiento ni diseño cuando la tarea sea solo documental o de diagnóstico.

## Uso eficiente de contexto y tokens

- Leer primero `PROJECT_CONTEXT.md`; después abrir únicamente los archivos y rangos relacionados con la tarea.
- Usar `rg`/`rg --files` para localizar símbolos. Excluir `node_modules`, artefactos de compilación y archivos generados.
- No volver a inspeccionar archivos ya comprendidos si no cambiaron.
- Preferir diffs pequeños y verificaciones dirigidas; ampliar la revisión solo si aparece una dependencia real.
- Resumir resultados y evitar repetir código completo en el chat. Referenciar rutas y líneas cuando ayude.
- No navegar por todos los componentes de `components/ui`; son infraestructura shadcn y solo deben abrirse si la tarea los afecta.
- Actualizar `PROJECT_CONTEXT.md` únicamente cuando cambien arquitectura, fórmulas, funcionalidades, decisiones o pendientes relevantes.
