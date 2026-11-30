'use client';

import { MASCOT_ANIMATIONS, type MascotMood } from '@/base/constants/mascot';
import styles from './AppMascot.module.css';

export type { MascotMood } from '@/base/constants/mascot';

/** Decorative artwork; adjacent copy and accessible controls carry the meaning. */
interface AppMascotProps { size?: number; mood?: MascotMood; decorative?: boolean }

const AppMascot = ({ size = 112, mood = 'welcome', decorative = true }: AppMascotProps) => {
  const animation = MASCOT_ANIMATIONS[mood];
  return <span className={styles.mascot} data-mood={mood} data-action={animation.action}
    role={decorative ? undefined : 'img'} aria-hidden={decorative ? true : undefined}
    aria-label={decorative ? undefined : 'Vi Vu'}
    style={{ width: size, height: size, backgroundImage: `url(/mascot/animated/${animation.action}.webp)`,
      animationDuration: `${animation.duration}ms` }} />;
};
export default AppMascot;
