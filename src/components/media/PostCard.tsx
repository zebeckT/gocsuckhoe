import React from 'react';
import Link from 'next/link';
import { MediaPost } from '@/types';

export function PostCard({
  post,
  isTopFeatured = false,
}: {
  post: MediaPost;
  isTopFeatured?: boolean;
}) {
  return (
    <div className={`post ${isTopFeatured ? 'top' : ''}`.trim()}>
      <div className="thumbnail">
        <Link href={`/bai-viet/${post.slug}`} title={post.title}>
          {post.thumbnail && <img src={post.thumbnail} alt={post.title} />}
          <span className="post_title">{post.title}</span>
        </Link>
      </div>
      <div className="detail">
        <div className="meta">
          <time className="entry-date published updated">{post.date}</time>
        </div>
        <div className="post_title">
          <Link href={`/bai-viet/${post.slug}`} title={post.title}>
            {post.title}
          </Link>
        </div>
        <div className="excerpt">
          <p>{post.excerpt}</p>
        </div>
        {isTopFeatured && (
          <p>
            <Link className="btn btn_more" href={`/bai-viet/${post.slug}`}>
              Xem thêm
            </Link>
          </p>
        )}
      </div>
      {!isTopFeatured && (
        <div className="view_more">
          <Link
            className="btn btn_more btn_more_nobg"
            href={`/bai-viet/${post.slug}`}
            title={post.title}
          >
            Xem thêm
          </Link>
        </div>
      )}
    </div>
  );
}
