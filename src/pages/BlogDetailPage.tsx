import type { FC } from 'react';
import { BlogCard } from '@/components/cards';
import { SectionHeading, SubpageHero } from '@/components/common';
import { blogPosts } from '@/data';
import { ContactSection } from '@/sections';

interface BlogDetailPageProps {
  slug: string;
}

export const BlogDetailPage: FC<BlogDetailPageProps> = ({ slug }) => {
  const post = blogPosts.find((item) => item.slug === slug) ?? blogPosts[0];
  const related = blogPosts.filter((item) => item.slug !== post.slug).slice(0, 3);

  return (
    <>
      <SubpageHero
        kicker={`${post.categoryLabel} · ${post.dateLabel} · ${post.readTime}`}
        title={post.title}
        subtitle={post.heroExcerpt}
      />

      <div className="blog-article-cover">
        <div className="blog-article-cover-frame">
          <img src={post.image} alt={post.title} className="blog-card-img" />
        </div>
      </div>

      <article className="blog-article-body">
        {post.sections.map((section, idx) => (
          <div key={section.heading}>
            <section>
              <h2 className="blog-article-section-title">{section.heading}</h2>
              {section.paragraphs.map((paragraph, pIdx) => (
                <p
                  key={pIdx}
                  className="blog-article-paragraph"
                  style={{ marginBottom: pIdx < section.paragraphs.length - 1 ? 16 : 0 }}
                >
                  {paragraph}
                </p>
              ))}
            </section>

            {idx === 0 ? (
              <div
                className="blog-article-cover-frame"
                style={{ marginTop: 32, marginBottom: 8 }}
              >
                <img
                  src={post.detailImage}
                  alt={`${post.title} visual study`}
                  className="blog-card-img"
                  loading="lazy"
                />
              </div>
            ) : null}
          </div>
        ))}
      </article>

      <section className="blog-related-section" aria-labelledby="related-posts-heading">
        <div className="container">
          <SectionHeading
            id="related-posts-heading"
            kicker="(More Journal)"
            title="Related Insights"
            variant="solid"
            align="left"
          />
          <div className="blog-grid" style={{ marginTop: 32 }}>
            {related.map((item) => (
              <BlogCard key={item.slug} post={item} />
            ))}
          </div>
        </div>
      </section>

      <ContactSection />
    </>
  );
};
