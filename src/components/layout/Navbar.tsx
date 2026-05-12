import { MapPin } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { cn } from '@/lib/utils';
import { getCurrentUser } from '@/lib/userStore';

const navItems = [
  { label: 'Home', path: '/home' },
  { label: 'Bookings', path: '/bookings' },
  { label: 'Pets', path: '/pets' },
  { label: 'Profile', path: '/profile' },
];

const Navbar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const user = getCurrentUser();
  const firstName = user?.name?.split(' ')[0] ?? '';
  const city = user?.addresses?.[user.addresses.length - 1]?.city ?? 'Ahmedabad';

  return (
    <header className="sticky top-0 z-50 bg-card/80 backdrop-blur-lg border-b border-border pt-safe">
      <div className="max-w-6xl mx-auto flex items-center justify-between gap-3 px-4 h-14">
        <Link to="/home" className="flex items-center gap-2 flex-shrink-0">
          <span className="text-2xl">🐾</span>
          <span className="text-2xl font-serif text-foreground leading-none">
            Cano<span className="text-accent italic">vet</span>
          </span>
        </Link>

        {/* Desktop nav links */}
        <nav className="hidden lg:flex items-center gap-1">
          {navItems.map(({ label, path }) => {
            const isActive = location.pathname === path;
            return (
              <button
                key={path}
                onClick={() => navigate(path)}
                className={cn(
                  'px-4 py-2 rounded-full text-sm font-medium transition-colors',
                  isActive
                    ? 'bg-secondary text-primary'
                    : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                )}
              >
                {label}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 bg-secondary rounded-full pl-2 pr-3 py-1 text-xs sm:text-sm min-w-0">
          {firstName && (
            <span className="hidden sm:inline text-foreground font-semibold truncate max-w-[80px]">
              Hi, {firstName}
            </span>
          )}
          <span className="hidden sm:inline w-px h-3 bg-border" />
          <MapPin className="w-3.5 h-3.5 text-primary flex-shrink-0" />
          <span className="text-foreground font-medium truncate max-w-[90px]">{city}</span>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
