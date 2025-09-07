'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { BlogPost } from '@/types/blog';
import { blogStorage } from '@/utils/storage';
import { Button } from '@/components/ui/Button';

export function BlogList() {
  const [posts, setPosts] = useState<BlogPost[]>([]);

  useEffect(() => {
    setPosts(blogStorage.getAllPosts());
  }, []);

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  if (posts.length === 0) {
    return (
      <div className="max-w-4xl mx-auto p-6">
        <div className="text-center py-12">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">No blog posts yet</h2>
          <p className="text-gray-600 mb-8">Create your first blog post to get started.</p>
          <Link href="/create">
            <Button size="lg">Create Your First Post</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Blog Posts</h1>
          <p className="text-gray-600 mt-2">Discover and read our latest articles</p>
        </div>
        <Link href="/create">
          <Button>New Post</Button>
        </Link>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {posts.map((post) => (
          <article
            key={post.id}
            className="bg-white rounded-lg border border-gray-200 shadow-lg hover:shadow-xl transition-shadow duration-300 overflow-hidden"
          >
            <div className="p-6">
              <div className="flex items-center justify-between mb-3">
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                  {post.category}
                </span>
                <time className="text-sm text-gray-500">
                  {formatDate(post.createdAt)}
                </time>
              </div>
              
              <h2 className="text-xl font-semibold text-gray-900 mb-2 line-clamp-2">
                {post.title}
              </h2>
              
              <p className="text-gray-600 text-sm mb-3">
                By {post.author}
              </p>
              
              <p className="text-gray-700 mb-4 line-clamp-3">
                {post.summary}
              </p>
              
              <Link
                href={`/blog/${post.id}`}
                className="inline-flex items-center text-blue-600 hover:text-blue-800 font-medium text-sm"
              >
                Read more →
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}