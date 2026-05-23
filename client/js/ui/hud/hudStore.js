import { create } from 'zustand';

/**
 * Store del HUD nuevo (Diablo/Ruthnar). Campos planos.
 * Alimentado por dual-write desde el modelo del juego (atributos.js / game.js),
 * leído por los componentes presentacionales de js/ui/hud/.
 *
 * Nota stamina (`sta`): el mock no la visualiza, pero se escribe igual al store
 * para tener el dato completo. Decisión de UI postponed.
 */
const useHudStore = create((set) => ({
	// stats vitales
	hp: 0,
	maxHp: 0,
	mana: 0,
	maxMana: 0,
	sta: 0,
	maxSta: 0,
	hambre: 0,
	maxHambre: 0,
	sed: 0,
	maxSed: 0,
	// progresión
	exp: 0,
	maxExp: 0,
	nivel: 0,
	oro: 0,
	// atributos
	fuerza: 0,
	agilidad: 0,
	// UI
	selectedSpellSlot: 0,

	// merge parcial de los stats agrupados (zustand mergea las keys top-level)
	setStats: (partial) => set(partial),
	setNivel: (nivel) => set({ nivel }),
	setOro: (oro) => set({ oro }),
	setAtributos: ({ fuerza, agilidad }) => set({ fuerza, agilidad }),
	setSelectedSpellSlot: (selectedSpellSlot) => set({ selectedSpellSlot })
}));

export { useHudStore };
export default useHudStore;
