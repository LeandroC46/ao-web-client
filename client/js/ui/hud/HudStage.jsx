import React, { useEffect, useLayoutEffect, useState } from 'react';
import { css, ThemeProvider } from '@emotion/react';
import theme from './theme';
import layout from './layout';
import { useHudStore } from './hudStore';
import Orb from './Orb.jsx';
import LevelDiamond from './LevelDiamond.jsx';
import XpTrack from './XpTrack.jsx';
import MiniOrb from './MiniOrb.jsx';
import SkillSlot from './SkillSlot.jsx';
import hudBarSrc from './assets/hud_bar.png';

/** Reactivo a una clase del <body>. El cliente togglea 'jugar' al entrar al juego
 *  (ui/uimanager.js). Sirve para montar el HUD solo in-game (no en login/crear). */
function useHasBodyClass(className) {
	const [has, setHas] = useState(() => document.body.classList.contains(className));
	useEffect(() => {
		const observer = new MutationObserver(() => {
			setHas(document.body.classList.contains(className));
		});
		observer.observe(document.body, { attributes: true, attributeFilter: ['class'] });
		return () => observer.disconnect();
	}, [className]);
	return has;
}

const FONTS_ID = 'hud-fonts';
const FONTS_HREF =
	'https://fonts.googleapis.com/css2?family=Cinzel:wght@400;600;700;900&family=IM+Fell+English:ital@0;1&display=swap';

const stageCss = css`
	position: fixed;
	left: 50%;
	bottom: -10px;
	width: ${layout.asset.width}px;
	height: ${layout.asset.height}px;
	transform-origin: bottom center;
	transform: translateX(-50%) scale(var(--hud-scale, 1));
	z-index: 30;
	pointer-events: none;
`;

const frameStyle = {
	position: 'absolute',
	left: 0,
	top: 0,
	width: '100%',
	height: '100%',
	zIndex: 3,
	userSelect: 'none',
	pointerEvents: 'none'
};

function computeScale() {
	const { width, height } = layout.asset;
	const maxW = window.innerWidth * 0.7;
	const maxH = window.innerHeight * 0.38;
	const scale = Math.min(maxW / width, maxH / height, 1);
	document.documentElement.style.setProperty('--hud-scale', scale.toFixed(4));
}

function HudStage() {
	const inGame = useHasBodyClass('jugar');

	// Scale dinámico: setear antes del primer paint para evitar flash sin escalar.
	useLayoutEffect(() => {
		computeScale();
		window.addEventListener('resize', computeScale);
		return () => window.removeEventListener('resize', computeScale);
	}, []);

	// Hotkeys 1-9/0 → selecciona slot. No intercepta si hay input/textarea focused.
	useEffect(() => {
		function onKeyDown(event) {
			const tag = document.activeElement?.tagName;
			if (tag === 'INPUT' || tag === 'TEXTAREA') {
				return;
			}
			const idx = layout.slots.findIndex((s) => s.key === event.key);
			if (idx >= 0) {
				useHudStore.getState().setSelectedSpellSlot(idx);
				event.preventDefault();
			}
		}
		window.addEventListener('keydown', onKeyDown);
		return () => window.removeEventListener('keydown', onKeyDown);
	}, []);

	// Google Fonts on-demand, idempotente. Sin cleanup: HudStage es singleton.
	useEffect(() => {
		if (!document.getElementById(FONTS_ID)) {
			const link = document.createElement('link');
			link.id = FONTS_ID;
			link.rel = 'stylesheet';
			link.href = FONTS_HREF;
			document.head.appendChild(link);
		}
	}, []);

	// Gate de render DESPUÉS de los hooks (Rules of Hooks): el HUD solo se muestra in-game.
	if (!inGame) {
		return null;
	}

	return (
		<ThemeProvider theme={theme}>
			<div css={stageCss}>
				{/* Orbes (container z1, fill z?, glass z2) + sus textos (z6) */}
				<Orb kind="hp" />
				<Orb kind="mana" />

				{/* XP tracks (z2) */}
				<XpTrack />

				{/* Mini-orbes (z5) */}
				<MiniOrb kind="str" />
				<MiniOrb kind="agi" />
				<MiniOrb kind="ham" />
				<MiniOrb kind="sed" />

				{/* Frame PNG (z3): encima de orbes/xp, debajo de texto/level/slots */}
				<img src={hudBarSrc} alt="" style={frameStyle} />

				{/* Nivel sobre el rombo (z7) */}
				<LevelDiamond />

				{/* Skillbar (z7) */}
				{layout.slots.map((_, i) => (
					<SkillSlot key={i} index={i} />
				))}
			</div>
		</ThemeProvider>
	);
}

export default HudStage;
