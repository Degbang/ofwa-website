import React from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { blogPosts, formatPostDate, postYear } from '../../data/blog';
import { usePageTitle } from '../../hooks/usePageTitle';
import styles from './Blog.module.css';

const years = [...new Set(blogPosts.map(postYear))];

// Open on the newest year with stories in it, not one holding only closed vacancies.
const defaultYear = postYear(blogPosts.find((post) => !post.closed) ?? blogPosts[0]);

const Blog: React.FC = () => {
  usePageTitle('Blog');

  const [params, setParams] = useSearchParams();
  const requested = params.get('year');
  const year = requested && years.includes(requested) ? requested : defaultYear;
  const posts = blogPosts.filter((post) => postYear(post) === year);

  return (
    <div className={styles.page}>
      <div className={['container', styles.layout].join(' ')}>
        <header className={styles.rail}>
          <p className={styles.kicker}>In our own words</p>
          <h1 className={styles.title}>The OFWA Blog</h1>
          <p className={styles.intro}>
            Workshops, campaigns, contests and community news from the OFWA team.
          </p>

          <div className={styles.years} role="group" aria-label="Choose a year">
            {years.map((y) => (
              <button
                key={y}
                type="button"
                className={[styles.year, y === year ? styles.yearActive : ''].join(' ')}
                aria-pressed={y === year}
                onClick={() => setParams({ year: y }, { replace: true })}
              >
                {y}
              </button>
            ))}
          </div>
        </header>

        <section aria-labelledby="blog-year">
          <h2 id="blog-year" className={styles.yearHeading}>
            {posts.length} posts from {year}
          </h2>
          <ul className={[styles.list, posts.length <= 4 ? styles.listLarge : ''].join(' ')}>
            {posts.map((post) => (
              <li key={post.slug}>
                <Link to={`/blog/${post.slug}`} className={styles.card}>
                  <img
                    className={styles.thumb}
                    src={post.cover.src}
                    width={post.cover.width}
                    height={post.cover.height}
                    alt=""
                    loading="lazy"
                  />
                  <span className={styles.cardText}>
                    <span className={styles.cardTitle}>{post.title}</span>
                    <span className={styles.cardDate}>
                      <time dateTime={post.date}>{formatPostDate(post.date)}</time>
                      {post.closed && ', vacancy closed'}
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
};

export default Blog;
