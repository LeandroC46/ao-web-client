import React from 'react';
import { css } from '@emotion/react';
import theme from './theme';
import layout from './layout';
import { useHudStore } from './hudStore';

const KIND_MAP = {
	str: { field: 'fuerza', layoutKey: 'strength', label: 'FUE', name: 'Fuerza' },
	agi: { field: 'agilidad', layoutKey: 'agility', label: 'AGI', name: 'Agilidad' },
	ham: { field: 'hambre', layoutKey: 'hunger', label: 'HAM', name: 'Hambre' },
	sed: { field: 'sed', layoutKey: 'thirst', label: 'SED', name: 'Sed' }
};

const baseCss = css`
	position: absolute;
	border-radius: 50%;
	display: grid;
	place-items: center;
	grid-template-rows: auto auto;
	gap: 0;
	z-index: 5;
	pointer-events: auto;
	border: 2px solid ${theme.metalDark};
	box-shadow:
		inset 0 0 10px rgba(0, 0, 0, 0.85),
		inset 0 -3px 6px rgba(0, 0, 0, 0.5),
		0 2px 8px rgba(0, 0, 0, 0.7);
	font-family: ${theme.serifDisplay};
	text-align: center;
	cursor: help;
	transition: transform 0.12s ease;

	&:hover {
		transform: scale(1.08);
	}

	strong {
		font-size: 9px;
		font-weight: 700;
		letter-spacing: 0.05em;
		line-height: 1;
		color: rgba(0, 0, 0, 0.85);
		text-shadow: 0 1px 1px rgba(255, 255, 255, 0.3);
	}

	span {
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

function MiniOrb({ kind }) {
	const meta = KIND_MAP[kind];
	const value = useHudStore((s) => s[meta.field]);
	const box = layout.miniOrbs[meta.layoutKey];

	return (
		<div
			css={[baseCss, kindCss[kind]]}
			style={{ left: box.x, top: box.y, width: box.w, height: box.h }}
			title={meta.name}
		>
			<strong>{meta.label}</strong>
			<span>{value}</span>
		</div>
	);
}

export default MiniOrb;
