import { ReactNode, useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Menu,
  X,
  Sprout,
  MessageSquare,
  AlertTriangle,
  FileText,
  Users,
  LogIn,
  UserPlus,
  User,
  LogOut,
  Settings,
} from "lucide-react";
import { useAuthStore } from "@/store/authStore";

interface LayoutProps {
  children: ReactNode;
}

const Layout = ({ children }: LayoutProps) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { user, isAuthenticated, logout } = useAuthStore();

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location]);

  const navigation = [
    { name: "Home", href: "/home", icon: Sprout, allowedRole: "all" },
    { name: "Ask Query", href: "/query", icon: MessageSquare, allowedRole: "farmer" },
    { name: "Alerts", href: "/alerts", icon: AlertTriangle, allowedRole: "farmer" },
    { name: "Expert Support", href: "/expert-support", icon: Users, allowedRole: "all" },
    { name: "Schemes", href: "/schemes", icon: FileText, allowedRole: "all" },
    { name: "About", href: "/about", icon: Users, allowedRole: "all" },
  ];

  const visibleNavigation = navigation.filter((item) => {
    if (!user) return true;
    if (user.role === "admin") return item.allowedRole !== "farmer";
    if (user.role === "farmer") return item.allowedRole !== "admin";
    return true;
  });

  const pageBackgrounds: Record<string, string> = {
    "/home": "grid-bg-green bg-grid-hero bg-gradient-to-br from-emerald-50 via-emerald-100 to-amber-50",
    "/query": "bg-gradient-to-br from-white via-gray-50 to-gray-100",
    "/alerts": "bg-gradient-to-br from-white via-gray-50 to-gray-100",
    "/schemes": "bg-gradient-to-br from-white via-gray-50 to-gray-100",
    "/about": "bg-gradient-to-br from-white via-gray-50 to-gray-100",
    "/dashboard": "bg-gradient-to-br from-white via-gray-50 to-gray-100",
    "/login": "bg-gradient-to-br from-white via-gray-50 to-gray-100",
    "/signup": "bg-gradient-to-br from-white via-gray-50 to-gray-100",
    "/profile": "bg-gradient-to-br from-white via-gray-50 to-gray-100",
    "/admin": "bg-gradient-to-br from-slate-800 via-slate-700 to-slate-900",
  };

  const pathname = location.pathname;
  let pageBg = pageBackgrounds[pathname] || "bg-background";
  if (!pageBackgrounds[pathname]) {
    if (pathname.startsWith("/advisory")) pageBg = "bg-gradient-to-br from-indigo-50 via-indigo-100 to-indigo-200";
    else if (pathname.startsWith("/alerts")) pageBg = pageBackgrounds["/alerts"];
    else if (pathname.startsWith("/schemes")) pageBg = pageBackgrounds["/schemes"];
    else if (pathname.startsWith("/admin")) pageBg = pageBackgrounds["/admin"];
  }

  const footerClass = pathname.startsWith("/admin")
    ? "border-t bg-slate-900 text-white animate-slide-up"
    : "border-t bg-muted/50 animate-slide-up";

  return (
    <div className={`min-h-screen flex flex-col transition-colors duration-700 ${pageBg} animate-page-fade`}>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 bg-primary text-primary-foreground px-4 py-2 rounded-md z-50 font-medium"
      >
        Skip to main content
      </a>

      <header className="sticky top-0 z-40 w-full border-b bg-gradient-to-r from-emerald-50 via-emerald-100 to-amber-50 backdrop-blur-md supports-[backdrop-filter]:bg-white/90 shadow-sm animate-slide-down">
        <div className="container flex h-18 items-center justify-between py-2">
          <Link to="/home" state={{ animateHero: true }} className="flex flex-col items-center sm:flex-row sm:items-center sm:space-x-3 group">
            <div className="rounded-xl bg-gradient-to-br from-forest-500 to-forest-600 p-3 shadow-lg group-hover:shadow-xl transition-all group-hover:scale-105 logo-pulse">
              <Sprout className="h-7 w-7 text-white" />
            </div>
            <div className="mt-2 sm:mt-0 text-center sm:text-left">
              <span className="text-lg sm:text-xl font-bold bg-gradient-to-r from-forest-700 to-emerald-600 bg-clip-text text-transparent block">
                Kisan Express
              </span>
              <p className="text-xs text-muted-foreground mt-1">AI-Powered Agricultural Advisory</p>
            </div>
          </Link>

          <nav className="hidden md:flex items-center space-x-2 ml-6">
            {visibleNavigation.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.href;
              const requiresAuth = item.href !== "/";
              return (
                <Link
                  key={item.name}
                  to={item.href}
                  state={item.href === "/home" ? { animateHero: true } : undefined}
                  onClick={(e) => {
                    if (!isAuthenticated && requiresAuth) {
                      e.preventDefault();
                      navigate("/login", { state: { from: { pathname: item.href } } });
                      return;
                    }
                    if (isAuthenticated && user) {
                      if (item.allowedRole === "farmer" && user.role !== "farmer") {
                        e.preventDefault();
                        navigate("/admin", { replace: true });
                        return;
                      }
                      if (item.allowedRole === "admin" && user.role !== "admin") {
                        e.preventDefault();
                        navigate("/", { replace: true });
                        return;
                      }
                    }
                  }}
                  aria-label={item.name}
                  className={`group flex items-center justify-center px-2 py-2 rounded-lg transition-colors duration-200 ${
                    isActive
                      ? "bg-gradient-to-r from-forest-600 to-emerald-600 text-white shadow-lg border border-forest-700"
                      : "text-forest-700 hover:text-white hover:bg-gradient-to-r hover:from-forest-500 hover:to-wheat-50"
                  }`}
                >
                  <div
                    className={`flex items-center justify-center w-10 h-10 rounded-lg nav-icon-hover ${
                      isActive
                        ? "bg-gradient-to-br from-forest-700 to-emerald-600 text-white"
                        : "bg-gradient-to-br from-white/60 to-forest-50 text-forest-700"
                    } transition-all`}
                  >
                    <Icon className={`h-5 w-5 ${isActive ? "text-white" : "text-forest-700 group-hover:text-white"}`} />
                  </div>
                  <span className="ml-0 max-w-0 overflow-hidden whitespace-nowrap opacity-0 group-hover:max-w-[160px] group-hover:ml-3 group-hover:opacity-100 transition-all duration-200 text-sm font-medium link-underline-anim">
                    {item.name}
                  </span>
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center space-x-4">
            {isAuthenticated && user ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="ghost"
                    className="hidden sm:flex items-center space-x-3 bg-gradient-to-r from-forest-50 to-wheat-50 px-4 py-2 rounded-xl border border-forest-100 h-auto hover:bg-gradient-to-r hover:from-forest-100 hover:to-wheat-100 transition-all card-tilt"
                  >
                    <div className="w-8 h-8 bg-gradient-to-br from-forest-500 to-forest-600 rounded-full flex items-center justify-center">
                      <span className="text-white text-sm font-bold">{user.firstName.charAt(0).toUpperCase()}</span>
                    </div>
                    <div className="text-left">
                      <span className="text-sm font-medium text-forest-700 block">Welcome, {user.firstName}</span>
                      <p className="text-xs text-muted-foreground">
                        {user.location?.district || "Not provided"}
                      </p>
                    </div>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56">
                  <DropdownMenuLabel>
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-gradient-to-br from-forest-500 to-forest-600 rounded-full flex items-center justify-center">
                        <span className="text-white font-bold">{user.firstName.charAt(0).toUpperCase()}</span>
                      </div>
                      <div>
                        <p className="font-medium">{user.firstName} {user.lastName}</p>
                        <p className="text-xs text-muted-foreground">{user.email}</p>
                      </div>
                    </div>
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem asChild>
                    <Link to="/profile" className="cursor-pointer">
                      <User className="w-4 h-4 mr-2" />
                      View Profile
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link to="/settings" className="cursor-pointer">
                      <Settings className="w-4 h-4 mr-2" />
                      Settings
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem
                    onClick={() => {
                      logout();
                      navigate("/login", { replace: true });
                    }}
                    className="cursor-pointer text-red-600 focus:text-red-600"
                  >
                    <LogOut className="w-4 h-4 mr-2" />
                    Logout
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <div className="hidden sm:flex items-center space-x-3">
                <Button variant="ghost" size="sm" asChild className="text-forest-700 hover:bg-forest-50">
                  <Link to="/login">
                    <LogIn className="w-4 h-4 mr-2" />
                    Login
                  </Link>
                </Button>
                <Button
                  size="sm"
                  asChild
                  className="bg-gradient-to-r from-forest-600 to-emerald-600 hover:from-forest-700 hover:to-forest-800 text-white"
                >
                  <Link to="/signup">
                    <UserPlus className="w-4 h-4 mr-2" />
                    Sign Up
                  </Link>
                </Button>
              </div>
            )}

            <Button
              variant="ghost"
              size="sm"
              className="md:hidden h-10 w-10 rounded-xl hover:bg-forest-50 transition-colors"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Toggle mobile menu"
            >
              {isMobileMenuOpen ? <X className="h-5 w-5 text-forest-600" /> : <Menu className="h-5 w-5 text-forest-600" />}
            </Button>
          </div>
        </div>

        {isMobileMenuOpen && (
          <div className="md:hidden border-t bg-gradient-to-br from-white to-forest-50/30 backdrop-blur-sm">
            <nav className="container py-6 space-y-3">
              {isAuthenticated && user && (
                <div className="bg-gradient-to-r from-white to-forest-50 rounded-xl p-4 mb-4 border border-forest-100">
                  <div className="flex items-center space-x-3 mb-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-forest-500 to-forest-600 rounded-full flex items-center justify-center">
                      <span className="text-white font-bold">{user.firstName.charAt(0).toUpperCase()}</span>
                    </div>
                    <div>
                      <p className="font-medium text-forest-700">{user.firstName} {user.lastName}</p>
                      <p className="text-xs text-muted-foreground">
                        {user.location?.district || "Not provided"}, {user.location?.state || "Unknown"}
                      </p>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <Button variant="outline" size="sm" asChild className="border-forest-300 text-forest-700 hover:bg-forest-50">
                      <Link to="/profile">
                        <User className="w-4 h-4 mr-2" />
                        Profile
                      </Link>
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => { logout(); navigate("/login", { replace: true }); }}
                      className="border-red-300 text-red-600 hover:bg-red-50"
                    >
                      <LogOut className="w-4 h-4 mr-2" />
                      Logout
                    </Button>
                  </div>
                </div>
              )}

              {visibleNavigation.map((item, index) => {
                const Icon = item.icon;
                const isActive = location.pathname === item.href;
                const requiresAuth = item.href !== "/";
                return (
                  <Link
                    key={item.name}
                    to={item.href}
                    onClick={(e) => {
                      if (!isAuthenticated && requiresAuth) {
                        e.preventDefault();
                        navigate("/login", { state: { from: { pathname: item.href } } });
                        return;
                      }
                      if (isAuthenticated && user) {
                        if (item.allowedRole === "farmer" && user.role !== "farmer") {
                          e.preventDefault();
                          navigate("/admin", { replace: true });
                          return;
                        }
                        if (item.allowedRole === "admin" && user.role !== "admin") {
                          e.preventDefault();
                          navigate("/", { replace: true });
                          return;
                        }
                      }
                    }}
                    className={`flex items-center space-x-4 px-4 py-3 rounded-xl text-base font-medium transition-all duration-200 animate-in slide-in-from-left ${
                      isActive
                        ? "bg-gradient-to-r from-slate-100 to-slate-50 text-slate-700 shadow-sm border border-slate-200"
                        : "text-muted-foreground hover:text-slate-700 hover:bg-gradient-to-r hover:from-slate-50 hover:to-white hover:shadow-sm"
                    }`}
                    style={{ animationDelay: `${index * 50}ms` }}
                  >
                    <div
                      className={`w-8 h-8 rounded-lg flex items-center justify-center nav-icon-hover ${
                        isActive ? "bg-forest-500" : "bg-gray-100"
                      }`}
                    >
                      <Icon className={`h-4 w-4 ${isActive ? "text-white" : "text-gray-600"}`} />
                    </div>
                    <span>{item.name}</span>
                    {isActive && <div className="ml-auto w-2 h-2 bg-forest-500 rounded-full"></div>}
                  </Link>
                );
              })}

              {!isAuthenticated && (
                <div className="pt-4 border-t border-forest-200 space-y-3">
                  <Link
                    to="/login"
                    className="flex items-center space-x-4 px-4 py-3 rounded-xl text-base font-medium text-muted-foreground hover:text-forest-700 hover:bg-gradient-to-r hover:from-forest-50 hover:to-wheat-50 hover:shadow-sm transition-all"
                  >
                    <div className="w-8 h-8 rounded-lg bg-gray-100 flex items-center justify-center">
                      <LogIn className="h-4 w-4 text-gray-600" />
                    </div>
                    <span>Login</span>
                  </Link>
                  <Link
                    to="/signup"
                    className="flex items-center space-x-4 px-4 py-3 rounded-xl text-base font-medium bg-gradient-to-r from-forest-600 to-forest-700 text-white shadow-sm transition-all"
                  >
                    <div className="w-8 h-8 rounded-lg bg-white/20 flex items-center justify-center">
                      <UserPlus className="h-4 w-4 text-white" />
                    </div>
                    <span>Sign Up</span>
                  </Link>
                </div>
              )}
            </nav>
          </div>
        )}
      </header>

      {isAuthenticated ? (
        <section id="main-content" className="flex-1 relative" role="main">
          {pathname.startsWith("/admin") && (
            <div
              className="absolute inset-0 bg-gradient-to-br from-emerald-50/50 via-amber-50/40 to-slate-800/5 backdrop-blur-sm pointer-events-none"
              aria-hidden
            />
          )}
          <div className="relative z-10 animate-content-fade">{children}</div>
        </section>
      ) : (
        <main id="main-content" className="flex-1 relative" role="main">
          {pathname.startsWith("/admin") && (
            <div
              className="absolute inset-0 bg-gradient-to-br from-emerald-50/50 via-amber-50/40 to-slate-800/5 backdrop-blur-sm pointer-events-none"
              aria-hidden
            />
          )}
          <div className="relative z-10 animate-content-fade">{children}</div>
        </main>
      )}

      <footer className={footerClass}>
        <div className="container py-4 text-center text-sm text-muted-foreground">
          © {new Date().getFullYear()} Kisan Express. All rights reserved.
        </div>
      </footer>
    </div>
  );
};

export default Layout;
