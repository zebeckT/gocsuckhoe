import React from 'react';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import type { Metadata } from 'next';
import Breadcrumb from '@/components/layout/Breadcrumb';
import { PostCard } from '@/components/media/PostCard';
import { SOCIAL_AND_SHOP_LINKS } from '@/data/navigation';
import {
  MEDIA_POSTS,
  getPostBySlug,
  getPostsByCategory,
} from '@/data/media';

export function generateStaticParams() {
  return MEDIA_POSTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) {
    return { title: 'Bài viết - XNK Trung ương 29' };
  }
  return {
    title: `${post.title} - XNK Trung ương 29`,
    description: post.excerpt,
  };
}

export default async function PostDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const related = getPostsByCategory(post.category)
    .filter((p) => p.slug !== post.slug)
    .slice(0, 3);

  return (
    <main>
      <Breadcrumb
        items={[
          { label: 'Trang chủ', href: '/' },
          { label: 'Truyền thông', href: '/truyen-thong' },
          { label: post.categoryName, href: `/${post.category}` },
          { label: post.title },
        ]}
      />

      <section>
        <div className="container">
          <div id="content-wrap">
            <div className="entry_group">
              <div id="entry-detail">
                <h1 id="entry-title">{post.title}</h1>
                <div className="meta" style={{ marginTop: '1.2rem' }}>
                  <time className="entry-date published updated">{post.date}</time>
                </div>

                <div className="post-content">
                  {post.thumbnail && (
                    <p>
                      <img
                        className="aligncenter"
                        src={post.thumbnail}
                        alt={post.title}
                        style={{ borderRadius: '1rem', marginBottom: '2rem' }}
                      />
                    </p>
                  )}

                  {post.content.map((para, idx) => (
                    <React.Fragment key={idx}>
                      <p style={{ marginBottom: '1.8rem' }}>
                        {idx === 0 ? <strong>{para}</strong> : para}
                      </p>
                      {post.images && post.images[idx + 1] && (
                        <p style={{ marginBottom: '2rem' }}>
                          <img
                            className="aligncenter"
                            src={post.images[idx + 1]}
                            alt={`${post.title} - ${idx + 1}`}
                            style={{ borderRadius: '1rem' }}
                          />
                        </p>
                      )}
                    </React.Fragment>
                  ))}
                </div>

                <div className="post-video" style={{ margin: '3rem 0' }}>
                  {post.videoId ? (
                    <iframe
                      width="100%"
                      height="400"
                      src={`https://www.youtube.com/embed/${post.videoId}`}
                      title={`Video: ${post.title}`}
                      style={{ border: 0, borderRadius: '1rem' }}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  ) : (
                    SOCIAL_AND_SHOP_LINKS.youtube && (
                      <a
                        href={SOCIAL_AND_SHOP_LINKS.youtube}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="youtube-channel-card"
                      >
                        Xem thêm video của XNK Trung ương 29 trên YouTube
                      </a>
                    )
                  )}
                </div>

                <div className="meta-footer">
                  <div>
                    Đăng bởi{' '}
                    <Link href="/ve-chung-toi" className="author-link">
                      XNK Trung ương 29
                    </Link>
                  </div>
                </div>
              </div>

              <div id="sidebar">
                <div className="widget widget_related">
                  <div className="widget_title">
                    <span>Bài viết liên quan</span>
                  </div>
                  <div className="widget_content">
                    {related.map((rel) => (
                      <PostCard key={rel.slug} post={rel} />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
