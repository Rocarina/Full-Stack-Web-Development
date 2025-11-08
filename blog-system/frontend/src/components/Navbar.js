import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="bg-gradient-to-r from-primary-600 to-primary-700 text-white shadow-xl">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center py-4">
          <Link href="/" className="text-2xl font-bold hover:text-primary-100 transition-colors">
            📝 My Blog
          </Link>
          <div className="flex items-center space-x-8">
            <Link href="/" className="hover:text-primary-100 transition-colors font-medium">
              Home
            </Link>
            <Link href="/posts" className="hover:text-primary-100 transition-colors font-medium">
              All Posts
            </Link>
            <Link 
              href="/posts/new" 
              className="bg-white text-primary-600 px-6 py-2.5 rounded-lg hover:bg-primary-50 transition-all hover:shadow-lg font-semibold"
            >
              + New Post
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}