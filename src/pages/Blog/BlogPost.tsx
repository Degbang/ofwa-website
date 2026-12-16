import React, { useEffect, useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import {
  blogPosts,
  formatPostDate,
  loadPostBody,
  postYear,
  type BlogPost as Post,
} from '../../data/blog';
import { usePageTitle } from '../../hooks/usePageTitle';
import styles from './BlogPost.module.css';

const Article: React.FC<{ post: Post; newer?: Post; older?: Post }> = ({ post, newer, older }) => {
  usePageTitle(post.title);

  const [body, setBody] = useState<string | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let current = true;
    loadPostBody(post.slug).then(
      (html) => current && setBody(html),
      () => current && setFailed(true),
    );
    return () => {
      current = false;
    };
  }, [post.slug]);

  const year = postYear(post);

  return (
    <article className={styles.page}>
      <header className={['container', styles.header].join(' ')}>
        <div className={styles.headerText}>
          <Link to={`/blog?year=${year}`} className={styles.back}>
            <ArrowLeft size={16} aria-hidden="true" />
            All posts from {year}
          </Link>
          <h1 className={styles.title}>{post.title}</h1>
          <p className={styles.meta}>
            <time dateTime={post.date}>{formatPostDate(post.date)}</time>
            {post.author && <span>By {post.author}</span>}
          </p>
          {post.closed && (
            <p className={styles.closed}>
              This vacancy has closed. We keep the advert here for the record.
            </p>
          )}
        </div>
        <img
          className={styles.cover}
          src={post.cover.src}
          width={post.cover.width}
          height={post.cover.height}
          alt={post.cover.alt}
        />
      </header>

      {failed ? (
        <p className={styles.body} role="alert">
          This post didn’t load. Check your connection and refresh the page.
        </p>
      ) : (
        // Our own archived posts, cleaned and stored in src/data/blog/content.
        <div
          className={styles.body}
          aria-busy={body === null}
          dangerouslySetInnerHTML={{ __html: body ?? '' }}
        />
      )}

      <nav className={['container', styles.more].join(' ')} aria-label="More posts">
        {[
          { label: 'Newer post', target: newer },
          { label: 'Older post', target: older },
        ].map(
          ({ label, target }) =>
            target && (
              <Link key={label} to={`/blog/${target.slug}`} className={styles.moreLink}>
                <img src={target.cover.src} alt="" loading="lazy" />
                <span>
                  <span className={styles.moreLabel}>{label}</span>
                  <span className={styles.moreTitle}>{target.title}</span>
                </span>
              </Link>
            ),
        )}
      </nav>
    </article>
  );
};

const BlogPost: React.FC = () => {
  const { slug } = useParams();
  const index = blogPosts.findIndex((post) => post.slug === slug);

  if (index === -1) return <Navigate to="/blog" replace />;

  return (
    <Article
      key={slug}
      post={blogPosts[index]}
      newer={blogPosts[index - 1]}
      older={blogPosts[index + 1]}
    />
  );
};

export default BlogPost;
