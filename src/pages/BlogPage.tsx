import { BlogCard } from '@/components/cards';
import { SubpageHero } from '@/components/common';
import { blogPosts } from '@/data';
import { ContactSection } from '@/sections';

export const BlogPage = () => (
  <>
    <SubpageHero kicker="(Journal)" title="Blog Insights" titleVariant="ghost" />

    <section className="blog-grid-section" aria-label="Blog Articles">
      <div className="container">
        <div className="blog-grid">
          {blogPosts.map((post) => (
            <BlogCard key={post.slug} post={post} />
          ))}
        </div>
      </div>
    </section>

    <ContactSection />
  </>
);
