import { Metadata } from 'next';
import Link from 'next/link';
import { getAllPosts, getAllCategories } from '@/lib/blog';
import BlogCard from '@/components/blog/BlogCard';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
  title: 'Trading Blog - Expert Insights & Market Analysis',
  description:
    'Read expert trading insights, market analysis, strategies, and tips for successful trading in Indian stock markets (NSE & BSE).',
  openGraph: {
    title: 'Trading Blog - TradeAssist India',
    description: 'Expert trading insights and market analysis for Indian stock markets',
    type: 'website',
  },
};

export default async function BlogPage() {
  const posts = await getAllPosts();
  const categories = await getAllCategories();
  const featuredPosts = posts.filter((post) => post.featured);
  const recentPosts = posts.slice(0, 6);

  return (
    <>
      <Navigation />
      <div className="min-h-screen bg-gray-50">
        {/* Header */}
        <header className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white py-20 px-4">
          <div className="max-w-7xl mx-auto text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 text-emerald-400">
              Trading Insights & Market Analysis
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto">
              Expert perspectives on Indian stock markets, trading strategies, and financial
              education
            </p>
          </div>
        </header>

        <div className="max-w-7xl mx-auto px-4 py-16">
          {/* Categories */}
          {categories.length > 0 && (
            <nav className="mb-12">
              <h2 className="text-2xl font-bold mb-6 text-slate-900">Categories</h2>
              <div className="flex flex-wrap gap-3">
                <Link
                  href="/blog"
                  className="px-6 py-2 bg-emerald-500 text-white rounded-full hover:bg-emerald-600 transition-colors font-medium"
                >
                  All Posts
                </Link>
                {categories.map((category) => (
                  <Link
                    key={category}
                    href={`/blog/category/${category.toLowerCase().replace(/\s+/g, '-')}`}
                    className="px-6 py-2 bg-white text-slate-900 rounded-full hover:bg-emerald-100 transition-colors border border-gray-200 font-medium"
                  >
                    {category}
                  </Link>
                ))}
              </div>
            </nav>
          )}

          {/* Featured Posts */}
          {featuredPosts.length > 0 && (
            <section className="mb-16">
              <h2 className="text-3xl font-bold mb-8 text-slate-900">Featured Articles</h2>
              <div className="grid md:grid-cols-2 gap-8">
                {featuredPosts.map((post) => (
                  <BlogCard key={post.slug} post={post} featured />
                ))}
              </div>
            </section>
          )}

          {/* Recent Posts */}
          <section>
            <h2 className="text-3xl font-bold mb-8 text-slate-900">
              {featuredPosts.length > 0 ? 'Recent Posts' : 'All Posts'}
            </h2>
            {recentPosts.length > 0 ? (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {recentPosts.map((post) => (
                  <BlogCard key={post.slug} post={post} />
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <p className="text-xl text-gray-600 mb-4">No blog posts yet.</p>
                <p className="text-gray-500">Check back soon for expert trading insights!</p>
              </div>
            )}
          </section>

          {/* Newsletter CTA */}
          <section className="mt-16 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-2xl p-12 text-white text-center">
            <h2 className="text-3xl font-bold mb-4">Stay Updated with Market Insights</h2>
            <p className="text-lg mb-8 opacity-90">
              Get weekly trading tips, market analysis, and exclusive strategies delivered to your
              inbox
            </p>
            <Link
              href="/#contact"
              className="inline-block bg-white text-emerald-600 font-bold py-3 px-8 rounded-lg hover:bg-gray-100 transition-colors"
            >
              Subscribe Now
            </Link>
          </section>
        </div>
      </div>
      <Footer />
    </>
  );
}
