// PROTOTYPE: throwaway switcher for bitplane-docs#8. Never merge.
import React, {useEffect} from 'react';
import {useHistory, useLocation} from '@docusaurus/router';

export function useParam(name: string, fallback: string): [string, (v: string) => void] {
  const location = useLocation();
  const history = useHistory();
  const params = new URLSearchParams(location.search);
  const value = params.get(name) ?? fallback;
  const set = (v: string) => {
    const next = new URLSearchParams(location.search);
    next.set(name, v);
    history.replace({...location, search: next.toString()});
  };
  return [value, set];
}

export default function PrototypeSwitcher({
  variants,
  names,
  extra,
  param = 'variant',
}: {
  param?: string;
  variants: string[];
  names: Record<string, string>;
  extra?: React.ReactNode;
}) {
  const [variant, setVariant] = useParam(param, variants[0]);
  const i = Math.max(0, variants.indexOf(variant));
  const go = (d: number) => setVariant(variants[(i + d + variants.length) % variants.length]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      if (t.closest('input, textarea, [contenteditable]')) return;
      if (e.key === 'ArrowLeft') go(-1);
      if (e.key === 'ArrowRight') go(1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  if (process.env.NODE_ENV === 'production') return null;
  return (
    <div className="proto-switcher">
      <button onClick={() => go(-1)} aria-label="Previous variant">←</button>
      <span>
        <b>{variants[i]}</b> ({names[variants[i]]})
      </span>
      <button onClick={() => go(1)} aria-label="Next variant">→</button>
      {extra}
    </div>
  );
}
