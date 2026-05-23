# Cliente — ao-web-client

Submódulo del proyecto `aoweb-project`. Para contexto general del proyecto, leer `CLAUDE.md` del repo parent (`~/projects/aoweb-project/CLAUDE.md`).

## Stack
- PixiJS para render del mundo del juego.
- React 18 + Zustand + Emotion para el HUD nuevo (Fase 1+).
- jQuery + jQuery UI para el HUD legacy (`#menuJuego`, inventory, chat) — en proceso de migración a React.
- WebSocket directo al bridge (websockify) que traduce a TCP hacia el server.

## Estructura mínima
- `js/network/gameclient.js` — capa de red, mantiene el WS, dispatch de packets entrantes.
- `js/network/protocol.js` — definición de packets.
- `js/ui/hud/` — código del HUD nuevo (React).
- `js/model/` — estado del juego (jQuery legacy).

## Reglas locales
- Cualquier deuda técnica identificada → `docs/technical-debt.md`.
- Recons profundos (>3 archivos) → `docs/architecture/<modulo>.md`.
- Skills/recetas → `docs/skills/`, solo después de repetir ≥3 veces.

Para reglas más generales (formato de commits, gitignore, etc.) ver el CLAUDE.md del parent.
