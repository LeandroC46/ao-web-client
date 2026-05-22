import React from 'react';
import { css } from '@emotion/react';
import theme from './theme';
import layout from './layout';
import { useHudStore } from './hudStore';

const slotCss = css`
	position: absolute;
	border: 0;
	background: transparent;
	padding: 0;
	pointer-events: auto;
	cursor: pointer;
	z-index: 7;

	.skill-icon {
		position: absolute;
		inset: 6px;
		display: grid;
		place-items: center;
		font-size: 30px;
		color: ${theme.bone};
		text-shadow:
			0 2px 3px #000,
			0 0 6px rgba(0, 0, 0, 0.9);
		background: radial-gradient(ellipse 80% 35% at 50% 0%, rgba(255, 230, 180, 0.12), transparent 60%),
			radial-gradient(ellipse 80% 35% at 50% 100%, rgba(0, 0, 0, 0.5), transparent 60%),
			linear-gradient(180deg, rgba(28, 22, 14, 0.95), rgba(8, 6, 4, 0.98));
		border-radius: 6px;
		box-shadow:
			inset 0 0 0 1px rgba(138, 122, 94, 0.25),
			inset 0 0 14px rgba(0, 0, 0, 0.95);
		transition:
			transform 0.12s ease,
			box-shadow 0.12s ease,
			filter 0.12s ease;
	}

	&:hover .skill-icon {
		filter: brightness(1.15) saturate(1.1);
		box-shadow:
			inset 0 0 0 1px rgba(201, 154, 66, 0.55),
			inset 0 0 14px rgba(0, 0, 0, 0.95),
			0 0 12px rgba(240, 200, 96, 0.25);
	}

	&.is-selected .skill-icon {
		box-shadow:
			inset 0 0 0 1px ${theme.goldBright},
			inset 0 0 14px rgba(0, 0, 0, 0.95),
			0 0 16px rgba(240, 200, 96, 0.65);
	}

	.skill-key {
		position: absolute;
		right: 3px;
		bottom: 2px;
		min-width: 16px;
		height: 16px;
		padding: 0 4px;
		display: grid;
		place-items: center;
		font-family: ${theme.serifDisplay};
		font-size: 10px;
		font-weight: 700;
		color: ${theme.goldBright};
		background: rgba(0, 0, 0, 0.85);
		border: 1px solid rgba(201, 154, 66, 0.55);
		text-shadow: 0 1px 1px #000;
		pointer-events: none;
	}
`;

function SkillSlot({ index }) {
	const slot = layout.slots[index];
	const selectedSpellSlot = useHudStore((s) => s.selectedSpellSlot);
	const isSelected = index === selectedSpellSlot;

	const handleClick = () => useHudStore.getState().setSelectedSpellSlot(index);

	return (
		<button
			type="button"
			css={slotCss}
			className={isSelected ? 'is-selected' : undefined}
			style={{ left: slot.x, top: slot.y, width: slot.w, height: slot.h }}
			title={`${slot.name} [${slot.key}]`}
			onClick={handleClick}
		>
			<span className="skill-icon">{slot.icon}</span>
			<span className="skill-key">{slot.key}</span>
		</button>
	);
}

export default SkillSlot;
