import Link from 'next/link';

const Header = () => {
  return (
    <header className="bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="text-2xl font-bold text-text-primary">
          Sialog
          </Link>
          <div className="flex items-center space-x-4">
            <Link href="/write" className="bg-velog-green text-white font-bold py-2 px-4 rounded-full hover:bg-green-600 transition-colors">
              새 글 작성
            </Link>
            <Link href="/admin" className="text-text-secondary hover:text-text-primary">관리자</Link>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;