import type { FC } from 'react';
import type { BlogPost } from '@/types';
import { Link } from '@/utils';

interface BlogCardProps {
  post: BlogPost;
}

/** Journal article card linking to /blog/:slug. */
export const BlogCard: FC<BlogCardProps> = ({ post }) => (
  <article className="blog-card">
    <Link to={`/blog/${post.slug}`} className="blog-card-media">
      <img
        src={post.image}
        alt={post.title}
        className="blog-card-img"
        loading="lazy"
      />
    </Link>

    <div className="blog-card-meta">
      <span>{post.categoryLabel}</span>
      <span className="blog-card-dot" aria-hidden="true" />
      <span>{post.readTime}</span>
    </div>

    <h2 className="blog-card-title">
      <Link to={`/blog/${post.slug}`}>{post.title}</Link>
    </h2>

    <p className="blog-card-excerpt">{post.subtitle}</p>
  </article>
);
