# Deuda técnica — Cliente (ao-web-client)

Documento vivo. Lista de mejoras pendientes identificadas durante el trabajo en el cliente. Cada entrada incluye: contexto, diseño propuesto, prioridad, y referencias a commits/branches relacionados.

Al cerrar una deuda, moverla a `## RESUELTAS` al final del archivo con su SHA de fix.

---

## P1 — HUD scale incorrecto en viewports grandes

### Síntoma
El HudStage calcula el scale en base a una fórmula que da resultados inesperados cuando el viewport del browser supera cierto tamaño (ej: 2133x950). Resultado observado: scale=0.7505 cuando debería ser 1.0. El canvas del juego queda visualmente "más chato" relativo al HUD.

### Diseño propuesto
Revisar la lógica de cálculo del scale en `js/ui/hud/HudStage.jsx`. Considerar también el aspect ratio y la altura del viewport, no solo el ancho. Posible fórmula:
`scale = Math.min(viewport.w / asset.w, viewport.h / asset.h * factor, 1)`.

### Prioridad
Baja. El usuario reportó que prefiere el comportamiento actual (más espacio para ver el mapa). Re-evaluar si en el futuro alguien lo reporta como bug.

### Scope
~1 hora investigación + fix. Branch sugerido: `fix/hud-scale-large-viewport`.

---

## P2 — HMR drop del WebSocket del juego

### Síntoma
Cuando webpack-dev-server recompila por HMR, el WebSocket del juego se cae. Hay que re-loguear.

### Diseño propuesto
Investigar si el WS pertenece a un módulo que tiene HMR habilitado y se está reinstanciando. Opción: marcar el módulo como "no-HMR" explícitamente, o agregar lógica de reconexión transparente que sobreviva al reload de módulos.

### Prioridad
Baja. Es molesto durante desarrollo pero no afecta producción.

### Scope
~1-2 horas. Branch sugerido: `fix/hmr-preserve-websocket`.

---

## RESUELTAS

(vacío — agregar entries cuando se cierren P1, P2, etc.)
