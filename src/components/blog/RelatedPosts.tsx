import Link from 'next/link';
import { format } from 'date-fns';
import type { BlogPost } from '@/types';

interface RelatedPostsProps {
  posts: BlogPost[];
}

export default function RelatedPosts({ posts }: RelatedPostsProps) {
  if (posts.length === 0) return null;

  return (
    <section className="mt-16">
      <h2 className="text-3xl font-bold text-slate-900 mb-8">Related Articles</h2>
      <div className="grid md:grid-cols-3 gap-6">
        {posts.map((post) => (
          <article
            key={post.slug}
            className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow"
          >
            <span className="inline-block px-3 py-1 bg-emerald-100 text-emerald-700 rounded-full text-xs font-medium mb-3">
              {post.category}
            </span>
            <h3 className="text-lg font-bold text-slate-900 mb-2 line-clamp-2">
              <Link
                href={`/blog/${post.slug}`}
                className="hover:text-emerald-600 transition-colors"
              >
                {post.title}
              </Link>
            </h3>
            <p className="text-sm text-gray-600 mb-3 line-clamp-2">{post.description}</p>
            <div className="flex items-center justify-between text-xs text-gray-500">
              <time dateTime={post.date}>{format(new Date(post.date), 'MMM dd, yyyy')}</time>
              <span>{post.readTime} min read</span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
