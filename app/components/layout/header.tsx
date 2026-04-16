import Link from 'next/link';
import { ThemeToggle } from '@/app/components/themes/themeToggle';
import { cookies } from 'next/headers';
import HeaderAuthLink from './headerAuthLink';
import NavbarSearch from './navbarSearch';

export default async function SiteHeader() {
  const cookieStore = await cookies();
  const isAuthenticated = !!cookieStore.get('accessToken');

  return (
    <header className="sticky top-0 z-20 border-b border-neutral-200/70 dark:border-neutral-800/70 bg-background/80 backdrop-blur">
      <div className="mx-auto flex w-full max-w-7xl items-center gap-3 px-4 sm:px-6 lg:px-8 h-14">
        <Link
          href="/"
          className="flex shrink-0 items-center gap-2 text-lg font-bold tracking-tight"
        >
          <span aria-hidden>🍳</span>
          <span className="hidden sm:inline">Vamos Cozinhar?</span>
        </Link>
        <div className="flex-1 max-w-md">
          <NavbarSearch />
        </div>
        <nav className="flex shrink-0 items-center gap-1 sm:gap-2">
          <HeaderAuthLink isAuthenticated={isAuthenticated} />
          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
}
