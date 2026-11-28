import type { CSSProperties } from 'react';

const SUNSET =
  'radial-gradient(circle at 45% 45%, #FFB36B 0%, #FF6A3D 22%, #FF4F8B 42%, #7B5CFF 62%, rgba(61,107,255,0) 74%)';

type OrbProps = {
  gradient?: string;
  size?: string;
  x?: string;
  y?: string;
  opacity?: number;
  scale?: number;
  drift?: boolean;
  className?: string;
  style?: CSSProperties;
};

/** Mancha de color difuminada. Se posiciona por su centro (x, y). */
export const Orb: React.FC<OrbProps> = ({
  gradient = SUNSET,
  size = '70%',
  x = '50%',
  y = '50%',
  opacity = 1,
  scale,
  drift = false,
  className = '',
  style,
}) => (
  <div
    aria-hidden="true"
    className={`aura-orb ${drift ? 'aura-drift' : ''} ${className}`}
    style={{
      background: gradient,
      width: size,
      aspectRatio: '1',
      left: x,
      top: y,
      opacity,
      transform: drift ? undefined : `translate(-50%, -50%) scale(${scale ?? 1})`,
      transition: 'opacity .6s ease, transform .8s cubic-bezier(.22,1,.36,1)',
      ...style,
    }}
  />
);

export const Grain: React.FC = () => <div aria-hidden="true" className="aura-grain" />;

export const Eyebrow: React.FC<{ children: React.ReactNode; light?: boolean }> = ({ children, light }) => (
  <p className={`text-[13px] font-medium uppercase tracking-[0.14em] ${light ? 'text-white/60' : 'text-aura-muted'}`}>
    {children}
  </p>
);

export const Arrow: React.FC<{ className?: string }> = ({ className = '' }) => (
  <span aria-hidden="true" className={`inline-block transition-transform duration-300 group-hover:translate-x-1 ${className}`}>
    →
  </span>
);

export { SUNSET };
