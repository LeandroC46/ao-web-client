import React from 'react';
import { css } from '@emotion/react';
import theme from './theme';
import layout from './layout';
import { useHudStore } from './hudStore';
import { miniCriticalPulse } from './animations';

const KIND_MAP = {
	str: {
		field: 'fuerza',
		maxField: null,
		layoutKey: 'strength',
		label: 'FUE',
		name: 'Fuerza',
		description: 'Fuerza · Aumenta el daño en combate cuerpo a cuerpo.'
	},
	agi: {
		field: 'agilidad',
		maxField: null,
		layoutKey: 'agility',
		label: 'AGI',
		name: 'Agilidad',
		description: 'Agilidad · Mejora evasión y golpes críticos.'
	},
	ham: {
		field: 'hambre',
		maxField: 'maxHambre',
		layoutKey: 'hunger',
		label: 'HAM',
		name: 'Hambre',
		description: 'Hambre · Comé pan para reponer. En 0, perdés energía.'
	},
	sed: {
		field: 'sed',
		maxField: 'maxSed',
		layoutKey: 'thirst',
		label: 'SED',
		name: 'Sed',
		description: 'Sed · Bebé agua para reponer. En 0, perdés energía.'
	}
};

// midpoint del gradient existente de cada stat consumible
const FLUID_COLOR = { ham: '#b07835', sed: '#4fa8c0' };

// Wrapper externo: posiciona, escala en hover y aloja el tooltip ::after.
// NO tiene overflow hidden, por eso el tooltip (arriba del orbe) no se clippea.
const wrapperCss = css`
	position: absolute;
	z-index: 5;
	pointer-events: auto;
	cursor: default;
	transition: transform 0.12s ease;

	&:hover {
		transform: scale(1.08);
	}
`;

const tooltipCss = css`
	&[data-tooltip]:hover::after {
		content: attr(data-tooltip);
		position: absolute;
		bottom: calc(100% + 10px);
		left: 50%;
		transform: translateX(-50%);
		background: rgba(20, 15, 10, 0.95);
		color: ${theme.bone};
		padding: 6px 12px;
		border: 1px solid ${theme.metal};
		border-radius: 3px;
		font-family: ${theme.serifDisplay};
		font-size: 11px;
		font-weight: 400;
		text-transform: none;
		letter-spacing: 0.3px;
		white-space: nowrap;
		pointer-events: none;
		z-index: 100;
		box-shadow: 0 2px 8px rgba(0, 0, 0, 0.7);
	}
`;

// Orbe interno: el círculo con su borde, sombra, fondo y (si fluid) el clip.
const orbCss = css`
	position: absolute;
	inset: 0;
	border-radius: 50%;
	display: grid;
	place-items: center;
	border: 2px solid ${theme.metalDark};
	box-shadow:
		inset 0 0 10px rgba(0, 0, 0, 0.85),
		inset 0 -3px 6px rgba(0, 0, 0, 0.5),
		0 2px 8px rgba(0, 0, 0, 0.7);
	font-family: ${theme.serifDisplay};
	text-align: center;

	span {
		position: relative;
		z-index: 2;
		font-size: 14px;
		font-weight: 700;
		line-height: 1;
		color: ${theme.bone};
		text-shadow:
			0 1px 2px #000,
			0 0 4px rgba(0, 0, 0, 0.8);
	}
`;

const kindCss = {
	str: css`
		background: radial-gradient(circle at 36% 28%, #d4ffc8 0%, #5cc73d 28%, #1a4a08 100%);
		box-shadow:
			inset 0 0 10px rgba(0, 0, 0, 0.85),
			inset 0 -3px 6px rgba(0, 0, 0, 0.5),
			0 0 14px rgba(92, 230, 64, 0.55);
	`,
	agi: css`
		background: radial-gradient(circle at 36% 28%, #fff5c0 0%, #e8c238 28%, #5a4108 100%);
		box-shadow:
			inset 0 0 10px rgba(0, 0, 0, 0.85),
			inset 0 -3px 6px rgba(0, 0, 0, 0.5),
			0 0 14px rgba(232, 194, 56, 0.55);
	`,
	ham: css`
		background: radial-gradient(circle at 36% 28%, #ffe5b8 0%, #b07835 28%, #3a1c08 100%);
	`,
	sed: css`
		background: radial-gradient(circle at 36% 28%, #c8efff 0%, #4fa8c0 28%, #0a2a38 100%);
	`
};

// fluid: overflow hidden para clippear el fill al círculo del orbe interno
const fluidContainerCss = css`
	overflow: hidden;
`;

const criticalCss = css`
	animation: ${miniCriticalPulse} 0.9s ease-in-out infinite;
`;

const fluidFillCss = (color, ratio) => css`
	position: absolute;
	left: 0;
	bottom: 0;
	width: 100%;
	height: ${ratio * 100}%;
	background: ${color};
	z-index: 1;
	transition: height 0.3s ease-out;
	border-radius: inherit;
`;

function MiniOrb({ kind }) {
	const meta = KIND_MAP[kind];
	const value = useHudStore((s) => s[meta.field]);
	const max = useHudStore((s) => (meta.maxField ? s[meta.maxField] : null));
	const box = layout.miniOrbs[meta.layoutKey];

	const isFluid = kind === 'ham' || kind === 'sed';
	const ratio = isFluid && max > 0 ? value / max : null;
	const isCritical = ratio !== null && ratio < 0.1;

	return (
		<div
			css={[wrapperCss, tooltipCss]}
			style={{ left: box.x, top: box.y, width: box.w, height: box.h }}
			data-tooltip={meta.description}
		>
			<div css={[orbCss, kindCss[kind], isFluid && fluidContainerCss, isCritical && criticalCss]}>
				{isFluid && ratio !== null && <div css={fluidFillCss(FLUID_COLOR[kind], ratio)} />}
				<span>{value}</span>
			</div>
		</div>
	);
}

export default MiniOrb;
