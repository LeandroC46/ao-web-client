import { keyframes } from '@emotion/react';

/** Onda en la superficie del líquido de los orbes. */
export const wave = keyframes`
	0%, 100% { transform: translateX(-2%) scaleY(1); }
	50% { transform: translateX(2%) scaleY(1.1); }
`;

/** Burbujas que suben dentro de los orbes. */
export const bubble = keyframes`
	0% { transform: translateY(0); opacity: 0; }
	25% { opacity: 1; }
	100% { transform: translateY(-80px); opacity: 0; }
`;

/** Pulso rojo del orbe de HP cuando baja del 25%. */
export const criticalPulse = keyframes`
	0%, 100% { box-shadow: inset 0 0 32px rgba(0,0,0,.95), 0 0 8px rgba(255,40,40,.45); }
	50% { box-shadow: inset 0 0 32px rgba(0,0,0,.95), 0 0 28px rgba(255,40,40,.95); }
`;

/** Pulso rojo para mini-orbs (HAM/SED <10%): solo glow, sin el inset de 32px
 *  de criticalPulse que es desproporcionado para los 56px de la mini-orb. */
export const miniCriticalPulse = keyframes`
	0%, 100% { box-shadow: 0 0 8px rgba(255, 40, 40, 0.45); }
	50% { box-shadow: 0 0 18px rgba(255, 40, 40, 0.95); }
`;
