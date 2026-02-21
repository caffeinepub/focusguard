import { createRouter, createRoute, createRootRoute, RouterProvider, Outlet, Link, useLocation } from '@tanstack/react-router';
import { ThemeProvider } from 'next-themes';
import Dashboard from './pages/Dashboard';
import WeeklyAnalytics from './pages/WeeklyAnalytics';
import AppLimits from './pages/AppLimits';
import FocusMode from './pages/FocusMode';
import StudyMode from './pages/StudyMode';
import PrivacyNotice from './pages/PrivacyNotice';
import { Home, BarChart3, Shield, Target, BookOpen, Lock } from 'lucide-react';
import { Toaster } from '@/components/ui/sonner';

function Layout() {
  const location = useLocation();
  
  const navItems = [
    { path: '/', label: 'Dashboard', icon: Home },
    { path: '/analytics', label: 'Analytics', icon: BarChart3 },
    { path: '/limits', label: 'App Limits', icon: Shield },
    { path: '/focus', label: 'Focus', icon: Target },
    { path: '/study', label: 'Study', icon: BookOpen },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 items-center justify-between px-4">
          <div className="flex items-center gap-3">
            <img src="/assets/generated/logo.dim_256x256.png" alt="FocusGuard" className="h-10 w-10" />
            <h1 className="text-xl font-bold tracking-tight">FocusGuard</h1>
          </div>
          <Link to="/privacy" className="text-sm text-muted-foreground hover:text-foreground transition-colors flex items-center gap-1">
            <Lock className="h-4 w-4" />
            Privacy
          </Link>
        </div>
      </header>

      {/* Main Content */}
      <main className="container px-4 py-8">
        <Outlet />
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 z-50 border-t bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container px-2">
          <div className="flex items-center justify-around py-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex flex-col items-center gap-1 px-3 py-2 rounded-lg transition-colors min-h-[48px] justify-center ${
                    isActive
                      ? 'text-primary bg-primary/10'
                      : 'text-muted-foreground hover:text-foreground hover:bg-accent'
                  }`}
                >
                  <Icon className="h-5 w-5" />
                  <span className="text-xs font-medium">{item.label}</span>
                </Link>
              );
            })}
          </div>
        </div>
      </nav>

      {/* Footer */}
      <footer className="border-t mt-20 mb-20 py-8 bg-muted/30">
        <div className="container px-4 text-center text-sm text-muted-foreground">
          <p>© {new Date().getFullYear()} FocusGuard. All data stored locally.</p>
          <p className="mt-2">
            Built with ❤️ using{' '}
            <a
              href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}

const rootRoute = createRootRoute({
  component: Layout,
});

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: Dashboard,
});

const analyticsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/analytics',
  component: WeeklyAnalytics,
});

const limitsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/limits',
  component: AppLimits,
});

const focusRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/focus',
  component: FocusMode,
});

const studyRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/study',
  component: StudyMode,
});

const privacyRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/privacy',
  component: PrivacyNotice,
});

const routeTree = rootRoute.addChildren([
  indexRoute,
  analyticsRoute,
  limitsRoute,
  focusRoute,
  studyRoute,
  privacyRoute,
]);

const router = createRouter({ routeTree });

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
      <RouterProvider router={router} />
      <Toaster />
    </ThemeProvider>
  );
}
