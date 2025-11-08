'use client';

import { useState, useEffect } from 'react';
import PostForm from '@/components/PostForm';
import Link from 'next/link';

export default function EditPostPage({ params }) {
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPost();
  }, []);

  const fetchPost = async () => {
    try {
      const response = await fetch(`http://localhost:5000/api/posts/${params.id}`);
      const data = await response.json();
      
      if (data.success) {
        setPost(data.data);
      }
    } catch (error) {
      console.error('Error fetching post:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        <p className="mt-4 text-gray-600">Loading post...</p>
      </div>
    );
  }

  if (!post) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <div className="text-6xl mb-4">😕</div>
        <h2 className="text-2xl font-bold text-gray-700 mb-2">Post not found</h2>
        <Link href="/posts" className="text-blue-600 hover:text-blue-800 font-semibold">
          ← Back to all posts
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-3xl">
      {/* Header */}
      <div className="mb-8">
        <Link 
          href={`/posts/${params.id}`}
          className="inline-flex items-center text-blue-600 hover:text-blue-800 mb-4 font-medium"
        >
          ← Back to post
        </Link>
        <h1 className="text-4xl font-bold text-gray-800 mb-2">Edit Post</h1>
        <p className="text-gray-600">Update your blog post details</p>
      </div>

      {/* Form */}
      <PostForm initialData={post} postId={params.id} />
    </div>
  );
}