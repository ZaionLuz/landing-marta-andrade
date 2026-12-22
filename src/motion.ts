import { useEffect, useRef, useState } from 'react';

const enabled = 'IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches;

// O CSS só esconde um traço antes de desenhá-lo quando esta classe existe.
// Sem ela (movimento reduzido ou navegador antigo), a página já nasce pronta.
if (enabled) document.documentElement.classList.add('motion');

/** Marca o elemento com `data-seen` na primeira vez em que ele aparece na tela. */
export function useSeen<T extends Element>(threshold = 0.4) {
  const ref = useRef<T>(null);
  const [seen, setSeen] = useState(!enabled);
  useEffect(() => {
    if (seen || !ref.current) return;
    const observer = new IntersectionObserver(([entry]) => entry.isIntersecting && setSeen(true), { threshold });
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [seen, threshold]);
  return { ref, 'data-seen': seen || undefined };
}

/** Diz se o elemento está na tela agora. */
export function useOnScreen<T extends Element>(initial: boolean) {
  const ref = useRef<T>(null);
  const [onScreen, setOnScreen] = useState(initial);
  useEffect(() => {
    if (!ref.current || !('IntersectionObserver' in window)) return setOnScreen(false);
    const observer = new IntersectionObserver(([entry]) => setOnScreen(entry.isIntersecting));
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  return [ref, onScreen] as const;
}
