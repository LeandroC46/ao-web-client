import React from 'react';
import { css } from '@emotion/react';
import theme from './theme';
import layout from './layout';
import { useHudStore } from './hudStore';

const levelCss = css`
	position: absolute;
	display: grid;
	place-items: center;
	font-family: ${theme.serifDisplay};
	font-weight: 900;
	font-size: 38px;
	color: ${theme.goldBright};
	text-shadow:
		0 2px 3px #000,
		0 0 8px rgba(0, 0, 0, 0.9),
		0 0 16px rgba(240, 200, 96, 0.65);
	letter-spacing: 0.02em;
	z-index: 7;
	pointer-events: none;
	line-height: 1;
`;

function LevelDiamond() {
	const nivel = useHudStore((s) => s.nivel);
	const box = layout.level;

	return (
		<div css={levelCss} style={{ left: box.x, top: box.y, width: box.w, height: box.h }}>
			{nivel}
		</div>
	);
}

export default LevelDiamond;
