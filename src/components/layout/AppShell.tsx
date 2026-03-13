import Navbar from './Navbar';
import BottomNav from './BottomNav';

interface AppShellProps {
  children: React.ReactNode;
  hideNav?: boolean;
}

const AppShell = ({ children, hideNav = false }: AppShellProps) => {
  return (
    <div className="min-h-screen bg-background max-w-md mx-auto relative">
      {!hideNav && <Navbar />}
      <main className={hideNav ? '' : 'safe-bottom'}>{children}</main>
      {!hideNav && <BottomNav />}
    </div>
  );
};

export default AppShell;
