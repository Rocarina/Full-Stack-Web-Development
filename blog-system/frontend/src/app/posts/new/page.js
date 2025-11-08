import PostForm from '@/components/PostForm';
import Link from 'next/link';

export default function NewPostPage() {
  return (
    <div className="container mx-auto px-4 py-8 max-w-3xl">
      {/* Header */}
      <div className="mb-8">
        <Link 
          href="/posts"
          className="inline-flex items-center text-blue-600 hover:text-blue-800 mb-4 font-medium"
        >
          ← Back to all posts
        </Link>
        <h1 className="text-4xl font-bold text-gray-800 mb-2">Create New Post</h1>
        <p className="text-gray-600">Share your thoughts and ideas with the world</p>
      </div>

      {/* Form */}
      <PostForm />
    </div>
  );
}