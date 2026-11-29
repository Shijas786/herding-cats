import { useEffect, useState } from 'react';
import type { Stats } from '../shared/api';

const ago = (at: number): string => {
  const s = Math.max(0, Math.round((Date.now() - at) / 1000));
  if (s < 60) return 'just now';
  if (s < 3600) return `${Math.floor(s / 60)}m ago`;
  return `${Math.floor(s / 3600)}h ago`;
};

/** Cycles through the latest solves so the post feels alive while you look at it. */
export const Ticker = ({ stats }: { stats: Stats }) => {
  const [i, setI] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setI((n) => n + 1), 3200);
    return () => clearInterval(id);
  }, []);
  const item = stats.recent[i % Math.max(1, stats.recent.length)];
  if (!item)
    return <span className="chip ticker">Be the first herder today</span>;
  return (
    <span className="chip ticker" key={`${item.name}-${i}`} aria-live="polite">
      <i className="live-dot" aria-hidden="true" />
      u/{item.name} herded in {item.moves} · {ago(item.at)}
    </span>
  );
};
