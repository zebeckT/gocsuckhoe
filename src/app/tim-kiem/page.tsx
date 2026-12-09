'use client';

import React, { Suspense, useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import Breadcrumb from '@/components/layout/Breadcrumb';
import ProductShelfGrid from '@/components/products/ProductShelfGrid';
import { PostCard } from '@/components/media/PostCard';
import { searchSiteContent } from '@/lib/search';

function SearchPageInner() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const initialQuery = searchParams.get('q') || searchParams.get('s') || '';
  const [inputVal, setInputVal] = useState(initialQuery);
  const [activeFilter, setActiveFilter] = useState<'all' | 'products' | 'posts' | 'jobs'>('all');

  useEffect(() => {
    setInputVal(initialQuery);
  }, [initialQuery]);

  const results = searchSiteContent(initialQuery);

  const onSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const q = inputVal.trim();
    router.push(q ? `/tim-kiem?q=${encodeURIComponent(q)}` : '/tim-kiem');
  };

  return (
    <main>
      <div className="page_banner_simple">
        <div className="container">
          <h1>Kết quả tìm kiếm</h1>
          <p>
            {initialQuery
              ? `Từ khóa: “${initialQuery}” — Tìm thấy ${results.total} kết quả phù hợp`
              : 'Nhập tên sản phẩm, dược liệu, tin tức hoặc vị trí tuyển dụng bạn muốn tra cứu'}
          </p>
        </div>
      </div>

      <Breadcrumb
        items={[
          { label: 'Trang chủ', href: '/' },
          { label: 'Tìm kiếm' },
        ]}
      />

      <section style={{ paddingBottom: '8rem' }}>
        <div className="container">
          <form
            className="search-form"
            onSubmit={onSearch}
            style={{ maxWidth: '64rem', margin: '0 auto 4rem auto' }}
          >
            <input
              type="text"
              placeholder="Ví dụ: Bảo Thanh, Dạ Hương, Ngọc Châu, Nguyên Xuân..."
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
            />
            <button type="submit">Tìm kiếm</button>
          </form>

          {initialQuery && (
            <>
              <div className="search_tabs">
                <button
                  type="button"
                  className={`search_tab_btn ${activeFilter === 'all' ? 'active' : ''}`}
                  onClick={() => setActiveFilter('all')}
                >
                  Tất cả ({results.total})
                </button>
                <button
                  type="button"
                  className={`search_tab_btn ${activeFilter === 'products' ? 'active' : ''}`}
                  onClick={() => setActiveFilter('products')}
                >
                  Sản phẩm ({results.products.length})
                </button>
                <button
                  type="button"
                  className={`search_tab_btn ${activeFilter === 'posts' ? 'active' : ''}`}
                  onClick={() => setActiveFilter('posts')}
                >
                  Tin tức &amp; Truyền thông ({results.posts.length})
                </button>
                <button
                  type="button"
                  className={`search_tab_btn ${activeFilter === 'jobs' ? 'active' : ''}`}
                  onClick={() => setActiveFilter('jobs')}
                >
                  Tuyển dụng ({results.jobs.length})
                </button>
              </div>

              {results.total === 0 && (
                <div style={{ textAlign: 'center', padding: '5rem 0' }}>
                  <p style={{ fontSize: '1.8rem', marginBottom: '2rem' }}>
                    Không tìm thấy nội dung nào khớp với từ khóa <strong>“{initialQuery}”</strong>.
                  </p>
                  <Link href="/san-pham" className="btn btn_more">
                    Khám phá toàn bộ sản phẩm XNK Trung ương 29
                  </Link>
                </div>
              )}

              {(activeFilter === 'all' || activeFilter === 'products') &&
                results.products.length > 0 && (
                  <div style={{ marginBottom: '6rem' }}>
                    <h2 className="blog_title">
                      <span>Sản phẩm ({results.products.length})</span>
                    </h2>
                    <ProductShelfGrid products={results.products} />
                  </div>
                )}

              {(activeFilter === 'all' || activeFilter === 'posts') &&
                results.posts.length > 0 && (
                  <div style={{ marginBottom: '6rem' }}>
                    <h2 className="blog_title">
                      <span>Bài viết &amp; Sự kiện ({results.posts.length})</span>
                    </h2>
                    <div className="list_post">
                      {results.posts.map((post) => (
                        <div key={post.slug} className="entry">
                          <PostCard post={post} />
                        </div>
                      ))}
                    </div>
                  </div>
                )}

              {(activeFilter === 'all' || activeFilter === 'jobs') &&
                results.jobs.length > 0 && (
                  <div>
                    <h2 className="blog_title">
                      <span>Cơ hội nghề nghiệp ({results.jobs.length})</span>
                    </h2>
                    <div className="list_tuyendung" style={{ marginBottom: '4rem' }}>
                      <table>
                        <thead>
                          <tr>
                            <th>Vị trí tuyển dụng</th>
                            <th>Nơi làm việc</th>
                            <th>Hạn nộp</th>
                          </tr>
                        </thead>
                        <tbody>
                          {results.jobs.map((job) => (
                            <tr key={job.slug}>
                              <td>
                                <Link href={`/co-hoi-nghe-nghiep/${job.slug}`}>{job.title}</Link>
                              </td>
                              <td>{job.location}</td>
                              <td>{job.deadline}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}
            </>
          )}
        </div>
      </section>
    </main>
  );
}

export default function TimKiemPage() {
  return (
    <Suspense fallback={<main className="section_page"><div className="container">Đang tải...</div></main>}>
      <SearchPageInner />
    </Suspense>
  );
}
