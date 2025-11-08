import Link from 'next/link';

export default function PostCard({ post }) {
  // Format date to readable string
  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-US', options);
  };

  // Get category color
  const getCategoryColor = (category) => {
    const colors = {
      Technology: 'bg-blue-100 text-blue-700',
      Lifestyle: 'bg-purple-100 text-purple-700',
      Travel: 'bg-green-100 text-green-700',
      Food: 'bg-orange-100 text-orange-700',
      General: 'bg-gray-100 text-gray-700',
    };
    return colors[category] || colors.General;
  };

  return (
    <div className="bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 overflow-hidden">
      <div className="p-6">
        {/* Category Badge */}
        <div className="flex items-center justify-between mb-3">
          <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getCategoryColor(post.category)}`}>
            {post.category}
          </span>
          <span className="text-sm text-gray-500">
            {formatDate(post.createdAt)}
          </span>
        </div>

        {/* Title */}
        <Link href={`/posts/${post._id}`}>
          <h2 className="text-2xl font-bold text-gray-800 mb-3 hover:text-blue-600 transition-colors cursor-pointer">
            {post.title}
          </h2>
        </Link>

        {/* Content Preview */}
        <p className="text-gray-600 mb-4 line-clamp-3">
          {post.content.substring(0, 150)}...
        </p>

        {/* Author & Actions */}
        <div className="flex items-center justify-between pt-4 border-t border-gray-100">
          <div className="flex items-center">
            <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white font-semibold mr-2">
              {post.author.charAt(0).toUpperCase()}
            </div>
            <span className="text-sm text-gray-700 font-medium">
              {post.author}
            </span>
          </div>
          
          <Link 
            href={`/posts/${post._id}`}
            className="text-blue-600 hover:text-blue-800 font-medium text-sm transition-colors"
          >
            Read More →
          </Link>
        </div>
      </div>
    </div>
  );
}