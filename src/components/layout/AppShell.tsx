import Navbar from './Navbar';
import BottomNav from './BottomNav';

interface AppShellProps {
  children: React.ReactNode;
  hideNav?: boolean;
}

const AppShell = ({ children, hideNav = false }: AppShellProps) => {
  return (
    <div className="min-h-screen bg-background relative">
      {!hideNav && <Navbar />}
      <main className={hideNav ? '' : 'safe-bottom lg:pb-0'}>
        <div className="max-w-6xl mx-auto">
          {children}
        </div>
      </main>
      {!hideNav && <BottomNav />}
    </div>
  );
};

export default AppShell;
