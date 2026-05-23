/**
 * Tokens de la estética Diablo/Ruthnar.
 * Copiados de las CSS vars del mock (mock/index.html :root), en camelCase.
 * Consumidos vía <ThemeProvider> de @emotion/react envolviendo <HudStage/>.
 */
const theme = {
	// paleta
	bloodBright: '#e22020',
	blood: '#b30f0f',
	bloodDeep: '#480303',
	manaBright: '#4cb2ff',
	manaMid: '#1265d8',
	manaDeep: '#0a1c4a',
	gold: '#c99a42',
	goldBright: '#f0c860',
	goldDeep: '#6b4818',
	greenGm: '#5de650',
	metal: '#8a7a5e',
	metalDark: '#2a1f12',
	parchment: '#d8c89f',
	bone: '#f7e7c1',
	// tipografías (comillas dobles internas para los nombres multi-palabra; CSS acepta ambas)
	serifDisplay: 'Cinzel, "Trajan Pro", "Times New Roman", serif',
	serifBody: '"IM Fell English", Georgia, serif'
};

export default theme;
