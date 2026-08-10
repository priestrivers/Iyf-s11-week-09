import { NavLink, Outlet } from 'react-router-dom';

const navItems = [
  { to: '/', label: 'Home', end: true },
  { to: '/posts', label: 'Notices' },
  { to: '/create', label: 'Post a notice' },
  { to: '/about', label: 'About' },
];

function navClass({ isActive }) {
  return [
    'font-body text-sm font-semibold tracking-wide transition-colors',
    isActive ? 'text-rust' : 'text-ink/70 hover:text-ink',
  ].join(' ');
}

function Layout() {
  return (
    <div className="flex min-h-screen flex-col">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-ink focus:px-4 focus:py-2 focus:text-panel"
      >
        Skip to content
      </a>

      <header className="border-b-2 border-ink/10 bg-board/95 backdrop-blur">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-5">
          <NavLink to="/" className="flex items-baseline gap-2">
            <span className="font-display text-2xl font-bold text-ink">CommunityHub</span>
            <span className="hidden font-mono text-xs text-sage sm:inline">est. this block</span>
          </NavLink>

          <nav aria-label="Primary" className="flex items-center gap-6">
            {navItems.map((item) => (
              <NavLink key={item.to} to={item.to} end={item.end} className={navClass}>
                {item.label}
              </NavLink>
            ))}
          </nav>
        </div>
      </header>

      <main id="main-content" className="mx-auto w-full max-w-5xl flex-1 px-6 py-10">
        <Outlet />
      </main>

      <footer className="border-t-2 border-ink/10 bg-ink text-panel">
        <div className="mx-auto max-w-5xl px-6 py-6 text-center font-mono text-xs text-panel/70">
          &copy; 2026 CommunityHub — notices pinned by neighbors, for neighbors.
        </div>
      </footer>
    </div>
  );
}

export default Layout;
