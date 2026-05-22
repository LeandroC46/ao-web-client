/**
 * Coordenadas del HUD medidas sobre el PNG del frame (assets/hud_bar.png).
 * Copiado tal cual de HUD_LAYOUT del mock (mock/index.html). El asset mide
 * 1774×481; todas las coords son relativas a ese tamaño y se escalan junto
 * con el stage vía --hud-scale.
 */
const HUD_LAYOUT = {
	asset: { width: 1774, height: 481 },
	orbs: {
		hp: { x: 170, y: 205, w: 215, h: 215 },
		mana: { x: 1389, y: 205, w: 215, h: 215 }
	},
	orbText: {
		hp: { x: 177, y: 295, w: 200, h: 30 },
		mana: { x: 1397, y: 295, w: 200, h: 30 }
	},
	level: { x: 832, y: 256, w: 110, h: 38 },
	xpLeft: { x: 467, y: 278, w: 383, h: 14 },
	xpRight: { x: 942, y: 278, w: 368, h: 14 },
	slots: [
		{ key: '1', x: 432, y: 302, w: 86, h: 127, icon: '🔥', name: 'Apocalipsis' },
		{ key: '2', x: 526, y: 302, w: 86, h: 127, icon: '⚡', name: 'Tempestad' },
		{ key: '3', x: 615, y: 302, w: 86, h: 127, icon: '🧊', name: 'Misil Mágico' },
		{ key: '4', x: 706, y: 302, w: 86, h: 127, icon: '☄️', name: 'Inmolar' },
		{ key: '5', x: 798, y: 302, w: 86, h: 127, icon: '🌀', name: 'Curar Heridas' },
		{ key: '6', x: 889, y: 302, w: 86, h: 127, icon: '💀', name: 'Maldición' },
		{ key: '7', x: 980, y: 302, w: 86, h: 127, icon: '✨', name: 'Resucitar' },
		{ key: '8', x: 1070, y: 302, w: 86, h: 127, icon: '🛡️', name: 'Brazos de Fuego' },
		{ key: '9', x: 1163, y: 302, w: 86, h: 127, icon: '🧪', name: 'Invisibilidad' },
		{ key: '0', x: 1255, y: 302, w: 86, h: 127, icon: '🗡️', name: 'Dardo Mágico' }
	],
	miniOrbs: {
		strength: { x: 365, y: 195, w: 56, h: 56 },
		agility: { x: 365, y: 280, w: 56, h: 56 },
		hunger: { x: 1353, y: 195, w: 56, h: 56 },
		thirst: { x: 1353, y: 280, w: 56, h: 56 }
	}
};

export default HUD_LAYOUT;
