import Link from 'next/link';

export default function Home() {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="text-center max-w-3xl mx-auto">
        <h1 className="text-5xl font-bold text-gray-800 mb-6">
          Welcome to Simple Blog System
        </h1>
        <p className="text-xl text-gray-600 mb-8">
          Share your thoughts, stories, and ideas with the world
        </p>
        <div className="space-x-4">
          <Link 
            href="/posts"
            className="inline-block bg-blue-600 text-white px-8 py-3 rounded-lg text-lg hover:bg-blue-700 transition"
          >
            View All Posts
          </Link>
          <Link 
            href="/posts/new"
            className="inline-block bg-green-600 text-white px-8 py-3 rounded-lg text-lg hover:bg-green-700 transition"
          >
            Create New Post
          </Link>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-8 mt-16">
        <div className="bg-white p-6 rounded-lg shadow-md">
          <div className="text-4xl mb-4">📖</div>
          <h3 className="text-xl font-bold mb-2">Read Posts</h3>
          <p className="text-gray-600">Browse through our collection of blog posts</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md">
          <div className="text-4xl mb-4">✍️</div>
          <h3 className="text-xl font-bold mb-2">Write Posts</h3>
          <p className="text-gray-600">Share your ideas and stories with everyone</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md">
          <div className="text-4xl mb-4">🔄</div>
          <h3 className="text-xl font-bold mb-2">Manage Posts</h3>
          <p className="text-gray-600">Edit or delete your posts anytime</p>
        </div>
      </div>
    </div>
  );
}