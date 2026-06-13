═══════════════════════════════════════════════════════════════
   ApiarIA v2 "BLACK SWARM" — INSTRUCCIONES PASO A PASO
   1.000 agentes · Multi-proveedor (Claude + Gemini + Perplexity)
   Enjambres de hasta 100 agentes por consulta · Grafo en vivo
═══════════════════════════════════════════════════════════════

¿QUÉ ES ESTO?
Una página web (alojada GRATIS en GitHub) con interfaz tipo chat
donde describes un problema técnico y un ENJAMBRE de agentes de IA
especializados lo ataca en paralelo desde 10 enfoques tácticos
distintos. Luego un Sintetizador fusiona las mejores respuestas
en una solución superior.

LA COLMENA COMPLETA:
  10 dominios × 10 especialistas × 10 enfoques = 1.000 AGENTES

  Dominios: SQL · Python · Lenguaje M (Power Query) · Google
  Sheets · Excel · Apps Script (GAS) · JavaScript · CSS · HTML ·
  Arquitectura

  Enfoques tácticos por especialista: Producción, Performance,
  Seguridad, Minimalista, Moderno, Compatible, QA Crítico,
  Refactor, Escalable, Didáctico.

CÓMO FUNCIONA DE VERDAD (sin humo):
  Cada agente es una llamada real a la API de un proveedor de IA
  (Claude, Gemini o Perplexity) con un "cerebro" (prompt)
  especializado distinto. La inteligencia vive en las APIs; tu
  colmena es la ORQUESTACIÓN: clasificar → desplegar enjambre →
  rankear por confianza → sintetizar.
  Un enjambre de 100 agentes = 100 llamadas reales a la API.

───────────────────────────────────────────────────────────────
CONTENIDO DEL ZIP
───────────────────────────────────────────────────────────────
ApiarIA-v2/
├── index.html         ← Interfaz Black Swarm (chat + grafo)
├── agents.js          ← Fábrica de los 1.000 agentes
├── providers.js       ← Conexión a Claude, Gemini y Perplexity
├── README.md
├── INSTRUCCIONES.txt  ← Este archivo
└── docs/              ← Arquitectura avanzada y escalado

═══════════════════════════════════════════════════════════════
PARTE 1 — CUENTA DE GITHUB (5 min)  [salta si ya tienes]
═══════════════════════════════════════════════════════════════
1. Entra a https://github.com → "Sign up"
2. Correo → contraseña → nombre de usuario → código de verificación.

═══════════════════════════════════════════════════════════════
PARTE 2 — CREAR EL REPOSITORIO (3 min)
═══════════════════════════════════════════════════════════════
1. Entra a https://github.com/new
2. Repository name:  apiaria
3. Selecciona "Public" → botón verde "Create repository".

═══════════════════════════════════════════════════════════════
PARTE 3 — SUBIR LOS ARCHIVOS (5 min)
═══════════════════════════════════════════════════════════════
1. Descomprime el ZIP en tu computador (clic derecho → Extraer todo).
2. En tu repositorio: "Add file" → "Upload files".
3. Arrastra estos TRES archivos (obligatorios):
      ✓ index.html
      ✓ agents.js
      ✓ providers.js
   (README.md y docs/ son opcionales pero recomendados.)
4. Escribe "ApiarIA v2" en el mensaje → "Commit changes".

⚠️ IMPORTANTE: si ya tenías la v1 subida, estos archivos la
   REEMPLAZAN. Sube los 3 y GitHub actualizará todo.

═══════════════════════════════════════════════════════════════
PARTE 4 — ACTIVAR GITHUB PAGES (3 min)  [salta si ya lo hiciste]
═══════════════════════════════════════════════════════════════
1. Pestaña "Settings" → menú "Pages".
2. Source: "Deploy from a branch" → Branch: "main" + "/ (root)" → Save.
3. Espera 1-2 min. Tu colmena vivirá en:
   https://TU-USUARIO.github.io/apiaria/

═══════════════════════════════════════════════════════════════
PARTE 5 — CONSEGUIR LAS API KEYS (los 3 proveedores)
═══════════════════════════════════════════════════════════════
Puedes usar UNO, DOS o LOS TRES. Recomendación para empezar:

★ GEMINI (GRATIS — empieza por aquí) ★
1. Entra a https://aistudio.google.com/apikey
2. Inicia sesión con tu cuenta de Google.
3. Clic en "Create API key" → copia la clave (empieza con "AIza").
4. La capa gratuita te permite enjambres de 100 agentes SIN COSTO
   (con límites de velocidad razonables).

CLAUDE / ANTHROPIC (de pago — máxima calidad de síntesis)
1. https://console.anthropic.com → crear cuenta.
2. "Billing" → agregar método de pago → cargar $5 USD.
3. "API Keys" → "Create Key" → copia la clave ("sk-ant-...").

PERPLEXITY (de pago — agentes con búsqueda web en vivo)
1. https://www.perplexity.ai/settings/api
2. Requiere suscripción/crédito API → "Generate" → copia ("pplx-...").
   Nota: Perplexity no permite conexión directa desde navegador;
   ApiarIA usa un proxy de respaldo automático (válido para
   pruebas; para producción seria monta tu propio proxy).

⚠️ REGLA DE ORO: las API keys NUNCA se escriben en el código ni
   se suben a GitHub. Solo se pegan en la página (se guardan en
   el navegador). Quien tenga tu key puede gastar tu crédito.

═══════════════════════════════════════════════════════════════
PARTE 6 — CONFIGURAR TU COLMENA (3 min)
═══════════════════════════════════════════════════════════════
1. Abre https://TU-USUARIO.github.io/apiaria/
2. Clic en "Proveedores y API Keys" (abajo a la izquierda).
3. Pega las claves de los proveedores que tengas.
4. ASIGNACIÓN DE ROLES (quién hace qué):
   • Coordinador  → clasifica el problema (1 llamada pequeña)
   • Enjambre     → los 5-100 agentes en paralelo
   • Sintetizador → fusiona las mejores respuestas (1 llamada)

   COMBINACIÓN RECOMENDADA (calidad/costo):
   • Coordinador:  Gemini  (gratis)
   • Enjambre:     Gemini  (gratis → enjambres de 100 sin costo)
   • Sintetizador: Claude  (mejor redacción final)  o Gemini si
                   quieres 100% gratis.
5. "Guardar".

═══════════════════════════════════════════════════════════════
PARTE 7 — USAR EL ENJAMBRE
═══════════════════════════════════════════════════════════════
1. En la barra izquierda elige el TAMAÑO DEL ENJAMBRE:
      5   → exploración rápida
      15  → estándar
      30  → profundo (recomendado)
      60  → intensivo
      100 → MÁXIMO (los 10 especialistas × 10 enfoques completos)
   Debajo verás el costo estimado por consulta según tu proveedor.

2. Escribe tu problema y presiona Enter. Verás en vivo:
   ✓ El Núcleo clasifica el dominio
   ✓ Barra de progreso: "47 / 100 completados"
   ✓ El dominio activo se enciende en rojo en la barra lateral

3. Pestaña "Colmena · grafo en vivo": el mapa completo de los
   1.000 agentes. El NÚCLEO al centro, los 10 dominios alrededor,
   y cada punto es un agente:
      gris  = en reserva
      rojo  = trabajando ahora mismo
      verde = completado
   ¡Lanza una consulta de 100 y míralos encenderse en oleadas!

4. La respuesta final incluye: solución fusionada + por qué
   funciona + hallazgos del enjambre (riesgos de seguridad, edge
   cases del QA, mejoras de performance) + alternativas + veredicto.

═══════════════════════════════════════════════════════════════
PARTE 8 — COSTOS REALES POR CONSULTA (aprox.)
═══════════════════════════════════════════════════════════════
                     5 agentes   30 agentes   100 agentes
  Gemini (gratis)      $0           $0            $0 *
  Claude (Haiku)      ~$0.05       ~$0.15        ~$0.45
  Perplexity          ~$0.06       ~$0.20        ~$0.60
  * dentro de los límites de la capa gratuita de Google.

═══════════════════════════════════════════════════════════════
PARTE 9 — PROBLEMAS COMUNES
═══════════════════════════════════════════════════════════════
❌ "invalid x-api-key" / "API key not valid"
   → Clave mal copiada. Vuelve a pegarla completa en Proveedores.
❌ "credit balance is too low" (Claude)
   → Recarga en console.anthropic.com → Billing.
❌ "RESOURCE_EXHAUSTED" o error 429 (Gemini)
   → Superaste el límite por minuto de la capa gratuita.
     Baja el enjambre a 15-30 o espera 1 minuto.
❌ Perplexity falla siempre
   → Es la restricción CORS. El proxy de respaldo a veces se
     satura; usa Gemini o Claude para el rol Enjambre.
❌ Página en blanco / 404
   → Verifica que index.html, agents.js y providers.js estén los
     TRES en la raíz del repo y Pages activado.
❌ El grafo no muestra actividad
   → El grafo se anima en la pestaña "Colmena" DURANTE la
     consulta; lánzala y cambia de pestaña para verla en vivo.

═══════════════════════════════════════════════════════════════
PARTE 10 — PERSONALIZAR TU COLMENA
═══════════════════════════════════════════════════════════════
• Agregar especialistas: edita agents.js en GitHub (lápiz ✏️).
  Cada dominio tiene una lista "esp" de 10 pares
  ["Nombre","descripción experta"]. Agrega más pares y la fábrica
  genera automáticamente 10 variantes (una por enfoque).
• Agregar un dominio completo: copia el bloque de un dominio en
  DOMINIOS, cámbiale el nombre/especialistas, y agrégalo al
  COORDINADOR_SYSTEM para que el Núcleo lo pueda clasificar.
• Cambiar modelos: en providers.js, campos modeloDefault y
  modeloSintesis de cada proveedor.

═══════════════════════════════════════════════════════════════
CHECKLIST FINAL
═══════════════════════════════════════════════════════════════
[ ] Repo "apiaria" con index.html + agents.js + providers.js
[ ] GitHub Pages activo → la página abre
[ ] Key de Gemini creada (gratis) y pegada en Proveedores
[ ] Roles asignados y guardados
[ ] Enjambre en 30 → primera consulta lanzada
[ ] Grafo en vivo: puntos rojos encendiéndose en oleadas
[ ] Subir a 100 agentes y ver la colmena a toda máquina

═══════════════════════════════════════════════════════════════
ApiarIA v2 "Black Swarm" · 1.000 agentes · Junio 2026
═══════════════════════════════════════════════════════════════
