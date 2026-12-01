import { Ticker } from '@/components/common';
import { tickers } from '@/data';

export const TickerSection = () => (
  <section className="ticker-section" aria-hidden="true">
    <div className="ticker-ribbon-stack">
      <Ticker items={tickers.heroOrange} variant="dark" />
      <Ticker items={tickers.heroDark} variant="orange" reverse />
    </div>
  </section>
);
