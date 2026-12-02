'use client';

import { MASCOT_ANIMATIONS, type MascotMood } from '@/base/constants/mascot';
import { preload } from 'react-dom';
import styles from './AppMascot.module.css';

export type { MascotMood } from '@/base/constants/mascot';

/** Decorative artwork; adjacent copy and accessible controls carry the meaning. */
interface AppMascotProps { size?: number; mood?: MascotMood; decorative?: boolean }

const AppMascot = ({ size = 112, mood = 'welcome', decorative = true }: AppMascotProps) => {
  const animation = MASCOT_ANIMATIONS[mood];
  const src = `/mascot/animated/${animation.action}.webp`;
  // Discover the CSS sprite during render, before the browser applies its background.
  preload(src, { as: 'image' });
  return <span className={styles.mascot} data-mood={mood} data-action={animation.action}
    role={decorative ? undefined : 'img'} aria-hidden={decorative ? true : undefined}
    aria-label={decorative ? undefined : 'Vi Vu'}
    style={{ width: size, height: size, backgroundImage: `url(${src})`,
      animationDuration: `${animation.duration}ms` }} />;
};
export default AppMascot;
