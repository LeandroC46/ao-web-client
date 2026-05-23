import React, { useEffect, useRef } from 'react';
import { css } from '@emotion/react';
import theme from './theme';
import layout from './layout';
import { useHudStore } from './hudStore';

const trackCss = css`
	position: absolute;
	border-radius: 2px;
	background: linear-gradient(180deg, rgba(0, 0, 0, 0.95), rgba(8, 5, 2, 0.85));
	box-shadow: inset 0 0 4px rgba(0, 0, 0, 0.95);
	overflow: hidden;
	z-index: 2;
`;

const fillCss = css`
	height: 100%;
	background: linear-gradient(180deg, rgba(255, 255, 255, 0.35) 0%, transparent 50%, rgba(0, 0, 0, 0.3) 100%),
		linear-gradient(90deg, ${theme.goldDeep}, ${theme.gold}, ${theme.goldBright});
	box-shadow:
		inset 0 0 4px rgba(255, 240, 200, 0.5),
		0 0 10px rgba(229, 157, 45, 0.7);
	transition: width 0.4s ease;
`;

/**
 * Track de XP partido en dos mitades (el frame PNG tapa el centro).
 * Animación secuenciada: al cruzar el 50% se retrasa el segmento que va
 * "después" para que primero se complete/vacíe el otro (lógica del mock).
 * El delay se computa en render a partir del pct previo (prevPctRef),
 * que se actualiza recién en el useEffect post-commit.
 */
function XpTrack() {
	const exp = useHudStore((s) => s.exp);
	const maxExp = useHudStore((s) => s.maxExp);

	const pct = maxExp > 0 ? exp / maxExp : 0;
	const leftPct = Math.min(1, pct / 0.5);
	const rightPct = Math.max(0, (pct - 0.5) / 0.5);

	const prevPctRef = useRef(pct);
	const prev = prevPctRef.current;

	let leftDelay = '0s';
	let rightDelay = '0s';
	if (prev < 0.5 && pct >= 0.5) {
		// cruza hacia arriba: el lado derecho arranca después de que el izq se llena
		rightDelay = '0.4s';
	} else if (prev >= 0.5 && pct < 0.5) {
		// cruza hacia abajo: el lado izquierdo espera a que el der se vacíe
		leftDelay = '0.4s';
	}

	useEffect(() => {
		prevPctRef.current = pct;
	}, [pct]);

	const lBox = layout.xpLeft;
	const rBox = layout.xpRight;

	return (
		<>
			<div css={trackCss} style={{ left: lBox.x, top: lBox.y, width: lBox.w, height: lBox.h }}>
				<div css={fillCss} style={{ width: `${leftPct * 100}%`, transitionDelay: leftDelay }} />
			</div>
			<div css={trackCss} style={{ left: rBox.x, top: rBox.y, width: rBox.w, height: rBox.h }}>
				<div css={fillCss} style={{ width: `${rightPct * 100}%`, transitionDelay: rightDelay }} />
			</div>
		</>
	);
}

export default XpTrack;
