import { Post } from '@/types';

// 임시 더미 데이터
const dummyPosts: Post[] = [
  {
    id: 1,
    title: '첫 번째 블로그 글',
    summary: '이것은 첫 번째 블로그 글의 요약입니다. Next.js와 TypeScript로 만들었습니다.',
    content: '# 첫 번째 블로그 글\n\n**Hello, World!** 이것은 마크다운으로 작성된 첫 번째 글입니다.\n\n- 항목 1\n- 항목 2\n\n```javascript\nconsole.log("Hello, Sialog!");\n```',
    slug: 'first-blog-post',
    createdAt: '2025-11-26',
    isVisible: true,
  },
  {
    id: 2,
    title: '두 번째 블로그 글 (숨김 처리)',
    summary: '이 글은 관리자 페이지에서만 보입니다.',
    content: '# 두 번째 블로그 글\n\n이 글은 숨김 처리되었습니다.',
    slug: 'second-blog-post-hidden',
    createdAt: '2025-11-27',
    isVisible: false,
  },
  {
    id: 3,
    title: 'Tailwind CSS 적용하기',
    summary: 'Tailwind CSS를 적용하여 블로그를 예쁘게 꾸며봅시다.',
    content: '# Tailwind CSS 적용하기\n\n`@apply`를 사용하면 편리합니다.',
    slug: 'using-tailwind-css',
    createdAt: '2025-11-28',
    isVisible: true,
  },
];

export const getPosts = async (): Promise<Post[]> => {
  // 실제 구현에서는 fetch를 사용하여 백엔드 API를 호출합니다.
  // 예: const res = await fetch('/api/posts');
  console.log('Fetching all posts...');
  return Promise.resolve(dummyPosts);
};

export const getPostBySlug = async (slug: string): Promise<Post | undefined> => {
  // 실제 구현에서는 fetch를 사용합니다.
  // 예: const res = await fetch(`/api/posts/${slug}`);
  console.log(`Fetching post with slug: ${slug}`);
  return Promise.resolve(dummyPosts.find((p) => p.slug === slug));
};

// 글 작성, 수정, 삭제 등의 API 함수도 여기에 추가할 수 있습니다.