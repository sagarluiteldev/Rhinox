import { useState } from 'react';
import { SectionHeading } from '@/components/common';
import { faqItems } from '@/data';

export const FaqSection = () => {
  const [openIndices, setOpenIndices] = useState<Set<number>>(() => new Set([1]));

  const toggleItem = (index: number) => {
    setOpenIndices((prev) => {
      const next = new Set(prev);
      if (next.has(index)) next.delete(index);
      else next.add(index);
      return next;
    });
  };

  const indexedItems = faqItems.map((item, idx) => ({ item, idx }));
  const leftColumn = indexedItems.filter(({ idx }) => idx % 2 === 0);
  const rightColumn = indexedItems.filter(({ idx }) => idx % 2 === 1);

  const renderColumn = (entries: typeof indexedItems) => (
    <div className="faq-column">
      {entries.map(({ item, idx }) => {
        const isOpen = openIndices.has(idx);
        const panelId = `faq-panel-${idx}`;
        return (
          <div
            key={item.question}
            className={`faq-item ${isOpen ? 'is-open' : ''}`}
            data-reveal
          >
            <button
              type="button"
              className="faq-trigger"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => toggleItem(idx)}
            >
              <span className="faq-question">{item.question}</span>
              <span className="faq-toggle-icon" aria-hidden="true">
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 14 14"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M2.5 7H11.5"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                  />
                  {!isOpen ? (
                    <path
                      d="M7 2.5V11.5"
                      stroke="currentColor"
                      strokeWidth="1.75"
                      strokeLinecap="round"
                    />
                  ) : null}
                </svg>
              </span>
            </button>

            <div id={panelId} className="faq-answer-panel">
              <div className="faq-answer-inner">
                <p className="faq-answer-text">{item.answer}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );

  return (
    <section className="faq-section" id="faq" aria-labelledby="faq-heading">
      <div className="container">
        <SectionHeading
          id="faq-heading"
          kicker="(FAQs)"
          title="Your Questions, Answered"
          subtitle="Here are answers to the most common questions teams ask before taking a project from sketch to live launch with us."
          variant="solid"
        />

        <div className="faq-columns">
          {renderColumn(leftColumn)}
          {renderColumn(rightColumn)}
        </div>
      </div>
    </section>
  );
};
