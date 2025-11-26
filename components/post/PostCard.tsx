import Link from 'next/link';
import { Post } from '@/types';

interface PostCardProps {
  post: Post;
}

const PostCard = ({ post }: PostCardProps) => {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300">
      <div className="p-6">
        <h2 className="text-2xl font-bold mb-2 text-gray-800">{post.title}</h2>
        <p className="text-gray-600 mb-4">{post.summary}</p>
        <div className="flex justify-between items-center">
          <span className="text-sm text-gray-500">{post.createdAt}</span>
          <Link href={`/posts/${post.slug}`} className="text-indigo-600 hover:text-indigo-800 font-semibold">Read More &rarr;</Link>
        </div>
      </div>
    </div>
  );
};

export default PostCard;