import Link from 'next/link';
import PostCard from '@/components/PostCard';

// Fetch posts on server side
async function getPosts() {
  try {
    const res = await fetch('http://localhost:5000/api/posts', {
      cache: 'no-store', // Always get fresh data
    });
    
    if (!res.ok) {
      throw new Error('Failed to fetch posts');
    }
    
    const data = await res.json();
    return data.data || [];
  } catch (error) {
    console.error('Error fetching posts:', error);
    return [];
  }
}

export default async function PostsPage() {
  const posts = await getPosts();

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-4xl font-bold text-gray-800 mb-2">All Blog Posts</h1>
          <p className="text-gray-600">Discover stories, thinking, and expertise from writers</p>
        </div>
        <Link 
          href="/posts/new"
          className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors font-semibold"
        >
          + New Post
        </Link>
      </div>

      {/* Posts Grid */}
      {posts.length === 0 ? (
        <div className="text-center py-16">
          <div className="text-6xl mb-4">📝</div>
          <h2 className="text-2xl font-bold text-gray-700 mb-2">No posts yet</h2>
          <p className="text-gray-600 mb-6">Be the first to create a blog post!</p>
          <Link 
            href="/posts/new"
            className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
          >
            Create First Post
          </Link>
        </div>
      ) : (
        <>
          <div className="mb-4 text-gray-600">
            Showing <span className="font-semibold">{posts.length}</span> posts
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {posts.map((post) => (
              <PostCard key={post._id} post={post} />
            ))}
          </div>
        </>
      )}
    </div>
  );
}