import PostCard from '@/components/post/PostCard';
import { getPosts } from '@/lib/api';

export default async function HomePage() {
  const allPosts = await getPosts();
  const visiblePosts = allPosts.filter(post => post.isVisible);

  return (
    <div className="w-full">
      {/* 정렬 버튼 */}
      <div className="flex items-center space-x-4 mb-6">
        <button className="font-bold text-lg text-text-primary pb-1 border-b-2 border-text-primary">
          최신
        </button>
        <button className="text-lg text-text-secondary hover:text-text-primary">
          트렌딩
        </button>
      </div>

      {/* 포스트 카드 그리드 */}
      <div className="grid gap-8 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {visiblePosts.map((post) => (
          <PostCard key={post.id} post={post} />
        ))}
      </div>
    </div>
  );
}