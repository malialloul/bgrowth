import { Text } from '@mantine/core';
import { useLang } from '@/lib/i18n';

export interface PriceTagProps {
  /** Amount in US dollars */
  usd: number;
  /** The price before the offer, crossed out */
  was?: number;
  /** usd · lbp · both (USD with LBP under it) */
  show?: 'usd' | 'lbp' | 'both';
  /** Lebanese pounds per dollar */
  rate?: number;
  size?: 'sm' | 'md' | 'lg';
}
export const fmtUSD = (n: number, lang: 'en' | 'ar') => (lang === 'ar' ? `${n.toFixed(2)} دولار` : `${n.toFixed(2)} USD`);
export const fmtLBP = (n: number, lang: 'en' | 'ar') => { const s = (Math.round(n / 1000) * 1000).toLocaleString('en-US'); return lang === 'ar' ? `${s} ل.ل.` : `${s} LBP`; };

/** Martly prices: dollars and/or Lebanese pounds, old price crossed out during an offer. */
export function PriceTag({ usd, was, show = 'usd', rate = 89500, size = 'md' }: PriceTagProps) {
  const lang = useLang();
  const fz = size === 'lg' ? 20 : size === 'sm' ? 14 : 16;
  const f = (n: number) => (show === 'lbp' ? fmtLBP(n * rate, lang) : fmtUSD(n, lang));
  return (
    <span style={{ display: 'inline-flex', flexDirection: 'column' }}>
      <span style={{ display: 'inline-flex', gap: 8, alignItems: 'baseline', flexWrap: 'wrap' }}>
        <Text span fw={700} fz={fz} className="amt"><bdi>{f(usd)}</bdi></Text>
        {was != null && <Text span fz={fz - 3} c="dimmed" td="line-through" className="amt"><span className="sr-only">{lang === 'ar' ? 'بدلًا من ' : 'was '}</span><bdi>{f(was)}</bdi></Text>}
      </span>
      {show === 'both' && <Text span fz={12} c="dimmed" className="amt"><bdi>≈ {fmtLBP(usd * rate, lang)}</bdi></Text>}
    </span>
  );
}
