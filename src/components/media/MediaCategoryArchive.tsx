'use client';

import React, { useState } from 'react';
import Breadcrumb from '@/components/layout/Breadcrumb';
import { PostCard } from '@/components/media/PostCard';
import { MEDIA_CATEGORIES, getPostsByCategory } from '@/data/media';
import { MediaCategorySlug } from '@/types';

export default function MediaCategoryArchive({
  categorySlug,
}: {
  categorySlug: MediaCategorySlug;
}) {
  const category = MEDIA_CATEGORIES[categorySlug];
  const allPosts = getPostsByCategory(categorySlug);
  const [page, setPage] = useState(1);
  const perPage = 6;
  const totalPages = Math.max(1, Math.ceil(allPosts.length / perPage));
  const visiblePosts = allPosts.slice((page - 1) * perPage, page * perPage);

  return (
    <main>
      <Breadcrumb
        items={[
          { label: 'Trang chủ', href: '/' },
          { label: 'Truyền thông', href: '/truyen-thong' },
          { label: category.title },
        ]}
      />

      <section className="single_ttsk">
        <div className="container">
          <h1 className="blog_title">
            <span>{category.title}</span>
          </h1>

          {visiblePosts.length > 0 && (
            <PostCard post={visiblePosts[0]} isTopFeatured />
          )}

          <div className="list_post">
            {visiblePosts.map((post) => (
              <div key={post.slug} className="entry">
                <PostCard post={post} />
              </div>
            ))}
          </div>

          {totalPages > 1 && (
            <div id="pagination">
              <div className="nav-links">
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((num) => (
                  <a
                    key={num}
                    href={`?page=${num}`}
                    className={`page-numbers ${page === num ? 'current' : ''}`}
                    onClick={(e) => {
                      e.preventDefault();
                      setPage(num);
                    }}
                  >
                    {num}
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
