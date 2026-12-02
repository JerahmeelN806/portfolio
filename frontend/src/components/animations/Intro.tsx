import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { WebsyMark } from '../ui/Primitives';
import { useAnimation } from './preferences';

const sessionKey = 'websy-welcome';

function hasSeenIntro() {
  try { return sessionStorage.getItem(sessionKey) === 'seen'; }
  catch { return false; }
}

export function Intro({ onReady }: { onReady: () => void }) {
  const { enabled } = useAnimation();
  const { pathname } = useLocation();
  const [open, setOpen] = useState(() => enabled && pathname === '/' && !hasSeenIntro());
  const [progress, setProgress] = useState(0);
  const visible = enabled && pathname === '/' && open;

  useEffect(() => {
    if (!visible) { onReady(); return; }
    let count = 0;
    let canceled = false;
    const update = () => { if (!canceled) setProgress(++count * 50); };
    const image = new Image();
    image.src = '/hero-laptop.webp';
    const close = () => {
      if (canceled) return;
      try { sessionStorage.setItem(sessionKey, 'seen'); } catch { /* storage is optional */ }
      setOpen(false);
    };
    const assets = [image.decode().finally(update), document.fonts.load('700 60px "Space Grotesk Variable"').finally(update)];
    const deadline = window.setTimeout(close, 1250);
    const minimum = new Promise<void>((resolve) => {
      const timer = window.setTimeout(resolve, 520);
      const cancel = () => { clearTimeout(timer); resolve(); };
      image.addEventListener('abort', cancel, { once: true });
    });
    void Promise.all([Promise.allSettled(assets), minimum]).then(close);
    const onKey = (event: KeyboardEvent) => { if (event.key === 'Escape') close(); };
    window.addEventListener('keydown', onKey);
    return () => {
      canceled = true;
      image.dispatchEvent(new Event('abort'));
      clearTimeout(deadline);
      window.removeEventListener('keydown', onKey);
    };
  }, [visible, onReady]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div className="site-intro" initial={false} exit={{ clipPath: 'inset(0 0 100% 0)' }} transition={{ duration: 0.4, ease: [0.76, 0, 0.24, 1] }}>
          <div className="intro-light" aria-hidden="true" />
          <div className="intro-center" aria-hidden="true"><WebsyMark stroke /><span>Websy</span><div className="intro-progress"><i style={{ width: `${progress}%` }} /></div></div>
          <button className="button button--secondary intro-skip" onClick={() => {
            try { sessionStorage.setItem(sessionKey, 'seen'); } catch { /* storage is optional */ }
            setOpen(false);
          }}>Skip intro</button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
