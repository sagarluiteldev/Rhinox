import type { FC } from 'react';
import { SubpageHero } from '@/components/common';
import type { LegalSection } from '@/types';

interface LegalPageProps {
  title: string;
  sections: LegalSection[];
}

export const LegalPage: FC<LegalPageProps> = ({ title, sections }) => {
  const updated = sections[0]?.updated;

  return (
    <>
      <SubpageHero kicker="(Legals)" title={title} subtitle={updated} />

      <div className="legal-body">
        {sections.map((section) => (
          <section key={section.heading}>
            <h2 className="legal-section-title">{section.heading}</h2>
            {section.paragraphs.map((para, idx) => (
              <p key={idx} className="legal-paragraph">
                {para}
              </p>
            ))}
            {section.bullets ? (
              <ul className="legal-list">
                {section.bullets.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            ) : null}
          </section>
        ))}
      </div>
    </>
  );
};
