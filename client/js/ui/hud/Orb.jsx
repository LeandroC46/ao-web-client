import React from 'react';
import { css } from '@emotion/react';
import theme from './theme';
import layout from './layout';
import { useHudStore } from './hudStore';
import { wave, bubble, criticalPulse } from './animations';

const containerCss = css`
	position: absolute;
	border-radius: 50%;
	overflow: hidden;
	z-index: 1;
	pointer-events: none;
	background: radial-gradient(circle at 50% 38%, rgba(255, 255, 255, 0.05), rgba(0, 0, 0, 0.5) 70%);
	box-shadow: inset 0 0 32px rgba(0, 0, 0, 0.95);
`;

const criticalCss = css`
	animation: ${criticalPulse} 1.2s ease-in-out infinite;
`;

const fillBaseCss = css`
	position: absolute;
	left: 0;
	right: 0;
	bottom: 0;
	height: calc(var(--value, 1) * 100%);
	transition: height 0.3s ease;

	&::before {
		content: '';
		position: absolute;
		left: -10%;
		right: -10%;
		top: -10px;
		height: 18px;
		background: rgba(255, 255, 255, 0.25);
		border-radius: 50%;
		filter: blur(2px);
		animation: ${wave} 4s ease-in-out infinite;
	}

	&::after {
		content: '';
		position: absolute;
		left: 35%;
		bottom: 10%;
		width: 6px;
		height: 6px;
		border-radius: 50%;
		background: rgba(255, 255, 255, 0.55);
		box-shadow:
			12px -22px 0 -1px rgba(255, 255, 255, 0.4),
			-8px -38px 0 -2px rgba(255, 255, 255, 0.35),
			20px -50px 0 -1px rgba(255, 255, 255, 0.3);
		animation: ${bubble} 3.5s ease-in-out infinite;
	}
`;

const fillHpCss = css`
	background: radial-gradient(ellipse at 50% 0%, rgba(255, 180, 150, 0.35), transparent 30%),
		linear-gradient(180deg, #ff5a3a 0%, #c41818 18%, #861010 50%, #380404 100%);
	box-shadow:
		inset 0 0 28px rgba(255, 60, 40, 0.4),
		inset 0 -8px 22px rgba(0, 0, 0, 0.65),
		0 0 30px rgba(200, 30, 30, 0.45);
`;

const fillManaCss = css`
	background: radial-gradient(ellipse at 50% 0%, rgba(180, 220, 255, 0.4), transparent 30%),
		linear-gradient(180deg, #6cd0ff 0%, #2080e0 18%, #144aa8 50%, #050d2e 100%);
	box-shadow:
		inset 0 0 28px rgba(100, 180, 255, 0.4),
		inset 0 -8px 22px rgba(0, 0, 0, 0.65),
		0 0 30px rgba(30, 100, 220, 0.45);
`;

const glassCss = css`
	position: absolute;
	inset: 0;
	border-radius: 50%;
	background: radial-gradient(ellipse 50% 35% at 30% 22%, rgba(255, 255, 255, 0.5), transparent 60%),
		radial-gradient(ellipse 30% 20% at 70% 75%, rgba(255, 255, 255, 0.15), transparent 70%),
		radial-gradient(circle at center, transparent 65%, rgba(0, 0, 0, 0.55) 100%);
	z-index: 2;
	pointer-events: none;
	mix-blend-mode: screen;
`;

const valueTextCss = css`
	position: absolute;
	display: grid;
	place-items: center;
	font-family: ${theme.serifDisplay};
	font-size: 20px;
	font-weight: 700;
	letter-spacing: 0.05em;
	color: ${theme.bone};
	text-shadow:
		0 2px 3px #000,
		0 0 4px rgba(0, 0, 0, 0.95),
		0 0 12px rgba(255, 215, 135, 0.45);
	z-index: 6;
	pointer-events: none;
`;

const boxStyle = (box) => ({ left: box.x, top: box.y, width: box.w, height: box.h });

function Orb({ kind }) {
	const current = useHudStore((s) => (kind === 'hp' ? s.hp : s.mana));
	const max = useHudStore((s) => (kind === 'hp' ? s.maxHp : s.maxMana));

	const value = max > 0 ? Math.max(0, Math.min(1, current / max)) : 0;
	const critical = kind === 'hp' && max > 0 && value < 0.25;

	const orbBox = layout.orbs[kind];
	const textBox = layout.orbText[kind];

	return (
		<>
			<div css={[containerCss, critical && criticalCss]} style={boxStyle(orbBox)}>
				<div css={[fillBaseCss, kind === 'hp' ? fillHpCss : fillManaCss]} style={{ '--value': value }} />
				<div css={glassCss} />
			</div>
			<div css={valueTextCss} style={boxStyle(textBox)}>
				{current} / {max}
			</div>
		</>
	);
}

export default Orb;
