

import React, { useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { createPageUrl } from "@/utils";
import {
  Plus,
  Settings,
  Home,
  Camera,
  User as UserIcon,
  LogOut,
  Zap,
  BrainCircuit,
  Shield
} from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarHeader,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import AIAssistant from "./components/support/AIAssistant";
import LanguageCurrencySelector from "./components/shared/LanguageCurrencySelector";
import AvatarDisplay from "./components/user/AvatarDisplay";
import { t } from "./components/utils/translations";
import { User } from "@/api/entities";
import { loadUserSafely, clearUserCache } from "./components/utils/userCache";
import { performMemoryCleanup } from "./components/utils/performanceMonitor";
import NotificationService from "./components/notifications/NotificationService";
import InAppNotificationCenter from "./components/notifications/InAppNotificationCenter";

const navigationItems = [
  {
    title: "dashboard.title",
    url: createPageUrl("Dashboard"),
    icon: Home,
    gradient: "from-green-400 to-emerald-500"
  },
  {
    title: "dashboard.addItem",
    url: createPageUrl("AddItem"),
    icon: Plus,
    gradient: "from-emerald-400 to-teal-500"
  },
  {
    title: "settings.title",
    url: createPageUrl("Settings"),
    icon: Settings,
    gradient: "from-teal-400 to-cyan-500"
  },
];

const Logo = () => (
  <Link to={createPageUrl("Dashboard")}>
    <div className="flex items-center gap-3 cursor-pointer">
      <div className="relative w-12 h-12">
        <Zap className="absolute text-yellow-400 w-6 h-6 -top-1 -left-1 transform -rotate-12" />
        <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl flex items-center justify-center shadow-lg transform rotate-12">
          <BrainCircuit className="w-7 h-7 text-white transform -rotate-12" />
        </div>
      </div>
      <div>
        <h2 className="text-2xl md:text-3xl font-black bg-gradient-to-r from-green-600 via-emerald-600 to-teal-600 bg-clip-text text-transparent">
          SoonGon
        </h2>
        <p className="text-[10px] md:text-xs font-bold text-green-600">Smart Pantry AI ✨</p>
      </div>
    </div>
  </Link>
);

// List of public pages that don't require authentication
const PUBLIC_PAGES = ['Welcome', 'PublicHelpCenter', 'PrivacyPolicy', 'TermsOfService', 'RefundPolicy', 'Pricing', 'Dashboard', 'Auth'];

export default function Layout({ children, currentPageName }) {
  const location = useLocation();
  const navigate = useNavigate();
  const [user, setUser] = React.useState(null);
  const [loading, setLoading] = React.useState(true);

  // Check if current page is public
  const isPublicPage = PUBLIC_PAGES.includes(currentPageName);

  // Memory cleanup on mount and interval - MUST be called before any conditional returns
  useEffect(() => {
    performMemoryCleanup();

    const cleanupInterval = setInterval(() => {
      performMemoryCleanup();
    }, 600000);

    return () => {
      clearInterval(cleanupInterval);
      performMemoryCleanup();
    };
  }, []);

  // Add iOS notification setup - MUST be called before any conditional returns
  useEffect(() => {
    import('./components/utils/iosNotifications');
  }, []);

  // Load user - MUST be called before any conditional returns
  React.useEffect(() => {
    loadUser();
  }, []);

  const loadUser = async () => {
    try {
      const currentUser = await loadUserSafely(User);
      setUser(currentUser);

      // Only redirect if setup is incomplete - otherwise let them stay
      if (currentUser && !currentUser.has_completed_setup) {
        window.location.href = createPageUrl('UserSetup');
        return;
      }

      if (currentUser && !currentUser.has_completed_permissions) {
        window.location.href = createPageUrl('PermissionsSetup');
        return;
      }

      setLoading(false); // User loaded successfully and passed all checks

    } catch (e) {
      console.error("Authentication check failed:", e);
      if (e.message && e.message.includes('Too many requests')) {
        setTimeout(() => {
          window.location.reload();
        }, 3000);
        return;
      }

      // User not logged in or authentication failed.
      clearUserCache(); // Ensure any bad cache is cleared
      setUser(null);    // Explicitly set user to null for guest state

      // Only redirect if on a protected page. Public pages (including Dashboard) should display as guest.
      if (!isPublicPage) {
        // Redirect to the Auth page for protected pages
        navigate(createPageUrl('Auth'));
      } else {
        setLoading(false); // Finished loading for public page (as guest)
      }
    }
  };

  const handleLogout = async () => {
    try {
      clearUserCache();
      await User.logout();
    } catch (error) {
      console.error("Logout failed:", error);
    } finally {
      window.location.href = createPageUrl('Welcome');
    }
  };

  const handleGoogleLogin = async () => {
    try {
      await User.login();
    } catch (error) {
      console.error('Google login failed:', error);
    }
  };

  const handleEmailLogin = () => {
    navigate(createPageUrl('Auth'));
  };

  const language = localStorage.getItem('soongon_language') || 'en';
  const isRTL = language === 'ar';

  const OWNER_EMAIL = 'simonkesete27@gmail.com';

  const displayNavItems = user && user.email === OWNER_EMAIL ? [
    ...navigationItems,
    {
      title: "Admin Panel",
      url: createPageUrl("AdminPanel"),
      icon: Shield,
      gradient: "from-slate-500 to-slate-700"
    }
  ] : navigationItems;

  // NOW we can do conditional rendering after all hooks have been called
  // Early return for truly public pages that don't need the full layout (excluding Dashboard and Auth)
  if (isPublicPage && currentPageName !== 'Dashboard' && currentPageName !== 'Auth') {
    return (
      <div className="min-h-screen bg-white">
        <style>{`
          * {
            -webkit-font-smoothing: antialiased;
            -moz-osx-font-smoothing: grayscale;
          }

          html, body, #root {
            background: #FFFFFF !important;
            direction: ltr;
            margin: 0;
            padding: 0;
          }
        `}</style>
        {children}
      </div>
    );
  }

  // Show minimal loading
  if (loading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-green-500"></div>
      </div>
    );
  }

  return (
    <SidebarProvider>
      <style>{`
        * {
          -webkit-font-smoothing: antialiased;
          -moz-osx-font-smoothing: grayscale;
        }

        html, body, #root {
          background: #FFFFFF !important;
          direction: ${isRTL ? 'rtl' : 'ltr'};
          margin: 0;
          padding: 0;
        }

        @media (prefers-reduced-motion: reduce) {
          *, *::before, *::after {
            animation-duration: 0.01ms !important;
            animation-iteration-count: 1 !important;
            transition-duration: 0.01ms !important;
          }
        }
      `}</style>



      <div className="min-h-screen flex w-full bg-white">
        {user && ( // Sidebar only renders if user is logged in
          <Sidebar className="border-r-2 border-green-200 bg-white shadow-lg hidden md:flex">
            <SidebarHeader className="border-b-2 border-green-100 p-6 bg-gradient-to-r from-green-50 to-emerald-50">
              <Logo />
            </SidebarHeader>

            <SidebarContent className="p-4 bg-white">
              <SidebarGroup>
                <SidebarGroupContent>
                  <SidebarMenu className="space-y-3">
                    {displayNavItems.map((item) => {
                      const isActive = location.pathname === item.url;
                      return (
                        <SidebarMenuItem key={item.title}>
                          <SidebarMenuButton asChild className="group relative overflow-hidden rounded-2xl">
                            <Link to={item.url} className="flex items-center gap-4 px-6 py-4">
                              {isActive && (
                                <div className={`absolute inset-0 bg-gradient-to-r ${item.gradient} rounded-2xl`} />
                              )}
                              <div className={`relative z-10 w-10 h-10 rounded-xl flex items-center justify-center ${
                                isActive ? 'bg-white/20 shadow-lg' : `bg-gradient-to-r ${item.gradient}`
                              }`}>
                                <item.icon className="w-5 h-5 text-white" />
                              </div>
                              <span className={`relative z-10 font-bold text-lg ${isActive ? 'text-white' : 'text-gray-700'}`}>
                                {typeof item.title === 'string' && item.title.includes('.') ? t(item.title) : item.title}
                              </span>
                            </Link>
                          </SidebarMenuButton>
                        </SidebarMenuItem>
                      );
                    })}
                  </SidebarMenu>
                </SidebarGroupContent>
              </SidebarGroup>

              <div className="mt-8 p-6 bg-gradient-to-br from-teal-100 via-cyan-100 to-blue-100 rounded-3xl border-2 border-teal-200 shadow-lg">
                <LanguageCurrencySelector />
              </div>

              <div className="mt-8 p-6 bg-gradient-to-br from-green-100 via-emerald-100 to-teal-100 rounded-3xl border-2 border-green-200 shadow-lg">
                <div className="text-center">
                  <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                    <Camera className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="font-black text-green-900 mb-2 text-xl">{t('button.scanNow')}</h3>
                  <p className="text-sm text-green-700 mb-4 font-semibold">{t('addItem.subtitle')}</p>
                  <Link to={createPageUrl("AddItem")}>
                    <button className="w-full bg-gradient-to-r from-green-600 via-emerald-600 to-teal-600 text-white px-4 py-3 rounded-2xl font-bold hover:shadow-xl transition-shadow text-xl">
                      {t('button.scanNow')} 📸
                    </button>
                  </Link>
                </div>
              </div>

              <div className="text-center text-gray-600 text-sm mt-8 space-y-2">
                <p>© 2025 SoonGon. All rights reserved.</p>
                <div className="flex justify-center gap-4 flex-wrap">
                  <Link to={createPageUrl('PrivacyPolicy')} className="text-green-600 hover:underline text-xs">Privacy Policy</Link>
                  <Link to={createPageUrl('TermsOfService')} className="text-green-600 hover:underline text-xs">Terms of Service</Link>
                  <Link to={createPageUrl('RefundPolicy')} className="text-green-600 hover:underline text-xs">Refund Policy</Link>
                  <Link to={createPageUrl('Support')} className="text-green-600 hover:underline text-xs">Support</Link>
                </div>
                <p className="text-xs">Need help? <a href="mailto:soongonhelp@gmail.com" className="text-green-600 hover:underline font-semibold">soongonhelp@gmail.com</a></p>
              </div>
            </SidebarContent>
          </Sidebar>
        )}

        <main className="flex-1 flex flex-col bg-white w-full">
          {/* Top header with Sign In / Sign Up for guests */}
          {!user && (
            <header className="bg-white border-b-2 border-green-100 px-4 md:px-8 py-4 shadow-sm sticky top-0 z-50">
              <div className="flex items-center justify-between max-w-7xl mx-auto">
                <Logo />
                <div className="flex items-center gap-3">
                  <Button
                    onClick={handleEmailLogin}
                    variant="outline"
                    className="border-2 border-green-300 text-green-700 hover:bg-green-50 font-bold px-4 md:px-6 py-2 md:py-3 rounded-xl"
                  >
                    Sign In
                  </Button>
                  <Button
                    onClick={handleEmailLogin}
                    className="bg-gradient-to-r from-green-600 via-emerald-600 to-teal-600 hover:from-green-700 hover:via-emerald-700 hover:to-teal-700 text-white font-bold px-4 md:px-6 py-2 md:py-3 rounded-xl shadow-lg"
                  >
                    Sign Up Free
                  </Button>
                </div>
              </div>
            </header>
          )}

          {/* Mobile header for logged in users */}
          {user && (
            <header className="bg-white border-b-2 border-green-100 px-4 py-3 md:hidden shadow-sm sticky top-0 z-50">
              <div className="flex items-center justify-between gap-3">
                <SidebarTrigger className="hover:bg-green-100 p-2 rounded-xl flex-shrink-0" />
                <Logo />
                <LanguageCurrencySelector compact />
              </div>
            </header>
          )}

          {user && (
            <div className="hidden md:flex items-center gap-3 absolute top-6 right-6 z-50">
              <InAppNotificationCenter />

              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="outline"
                    className="bg-white border-2 border-green-200 hover:border-green-300 hover:bg-green-50 rounded-2xl px-4 py-6 shadow-lg"
                  >
                    <div className="flex items-center gap-3">
                      {user.avatar_customization ? (
                        <AvatarDisplay avatar={user.avatar_customization} size="sm" animated={false} />
                      ) : (
                        <UserIcon className="w-5 h-5 text-green-600" />
                      )}
                      <span className="font-bold text-gray-700">{user.display_name || user.full_name?.split(' ')[0] || 'Menu'}</span>
                    </div>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-64 bg-white border-2 border-green-200 rounded-2xl shadow-2xl p-2">
                  {user.avatar_customization && (
                    <>
                      <div className="p-4 mb-2">
                        <div className="flex items-center gap-3 mb-3">
                          <AvatarDisplay avatar={user.avatar_customization} size="lg" animated={false} />
                          <div className="flex-1 min-w-0">
                            <p className="font-bold text-gray-900 truncate text-lg">{user.display_name || user.full_name}</p>
                            <p className="text-sm text-gray-500 truncate">{user.email}</p>
                          </div>
                        </div>
                      </div>
                      <DropdownMenuSeparator className="bg-green-200" />
                    </>
                  )}

                  <DropdownMenuItem asChild>
                    <Link to={createPageUrl("Settings")} className="flex items-center gap-3 px-4 py-3 cursor-pointer rounded-xl hover:bg-green-50">
                      <Settings className="w-5 h-5 text-green-600" />
                      <span className="font-semibold">{t('settings.title')}</span>
                    </Link>
                  </DropdownMenuItem>

                  {user && user.email === OWNER_EMAIL && (
                    <DropdownMenuItem asChild>
                      <Link to={createPageUrl("AdminPanel")} className="flex items-center gap-3 px-4 py-3 cursor-pointer rounded-xl hover:bg-slate-50">
                        <Shield className="w-5 h-5 text-slate-600" />
                        <span className="font-semibold">Admin Panel</span>
                      </Link>
                    </DropdownMenuItem>
                  )}

                  <DropdownMenuSeparator className="bg-green-200" />

                  <DropdownMenuItem onClick={handleLogout} className="flex items-center gap-3 px-4 py-3 cursor-pointer rounded-xl hover:bg-red-50 text-red-600">
                    <LogOut className="w-5 h-5" />
                    <span className="font-semibold">Logout</span>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          )}

          <div className="flex-1 overflow-auto w-full bg-white">
            {children}
          </div>

          {/* Bottom navigation for logged in users */}
          {user && (
            <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t-2 border-green-200 shadow-2xl z-50">
              <div className="flex justify-around items-center py-2 px-2">
                {displayNavItems.map((item) => {
                  const isActive = location.pathname === item.url;
                  return (
                    <Link key={item.title} to={item.url} className="flex flex-col items-center flex-1">
                      <div className={`p-3 rounded-2xl ${isActive ? `bg-gradient-to-r ${item.gradient}` : 'bg-gray-100'}`}>
                        <item.icon className={`w-5 h-5 ${isActive ? 'text-white' : 'text-gray-600'}`} />
                      </div>
                      <span className="text-[10px] font-bold mt-1 text-gray-500">
                        {typeof item.title === 'string' && item.title.includes('.') ? t(item.title) : item.title}
                      </span>
                    </Link>
                  );
                })}

                {user && (
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <button className="flex flex-col items-center flex-1">
                        <div className="p-3 rounded-2xl bg-gray-100">
                          {user.avatar_customization ? (
                            <AvatarDisplay avatar={user.avatar_customization} size="xs" animated={false} />
                          ) : (
                            <UserIcon className="w-5 h-5 text-gray-600" />
                          )}
                        </div>
                        <span className="text-[10px] font-bold mt-1 text-gray-500">Menu</span>
                      </button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="w-64 bg-white border-2 border-green-200 rounded-2xl shadow-2xl p-2 mb-2">
                      {user.avatar_customization && (
                        <>
                          <div className="p-4 mb-2">
                            <div className="flex items-center gap-3 mb-3">
                              <AvatarDisplay avatar={user.avatar_customization} size="md" animated={false} />
                              <div className="flex-1 min-w-0">
                                <p className="font-bold text-gray-900 truncate">{user.display_name || user.full_name}</p>
                                <p className="text-xs text-gray-500 truncate">{user.email}</p>
                              </div>
                            </div>
                          </div>
                          <DropdownMenuSeparator className="bg-green-200" />
                        </>
                      )}

                      <DropdownMenuItem asChild>
                        <Link to={createPageUrl("Settings")} className="flex items-center gap-3 px-4 py-3 cursor-pointer rounded-xl hover:bg-green-50">
                          <Settings className="w-5 h-5 text-green-600" />
                          <span className="font-semibold">{t('settings.title')}</span>
                        </Link>
                      </DropdownMenuItem>

                      {user && user.email === OWNER_EMAIL && (
                        <DropdownMenuItem asChild>
                          <Link to={createPageUrl("AdminPanel")} className="flex items-center gap-3 px-4 py-3 cursor-pointer rounded-xl hover:bg-slate-50">
                            <Shield className="w-5 h-5 text-slate-600" />
                            <span className="font-semibold">Admin Panel</span>
                          </Link>
                        </DropdownMenuItem>
                      )}

                      <DropdownMenuSeparator className="bg-green-200" />

                      <DropdownMenuItem onClick={handleLogout} className="flex items-center gap-3 px-4 py-3 cursor-pointer rounded-xl hover:bg-red-50 text-red-600">
                        <LogOut className="w-5 h-5" />
                        <span className="font-semibold">Logout</span>
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                )}
              </div>
            </div>
          )}

          {/* Bottom call-to-action for guests */}
          {!user && (
            <div className="md:hidden fixed bottom-0 left-0 right-0 bg-gradient-to-r from-green-600 via-emerald-600 to-teal-600 p-4 shadow-2xl z-50">
              <Button
                onClick={handleEmailLogin}
                className="w-full bg-white text-green-700 hover:bg-gray-100 font-bold py-4 rounded-xl shadow-lg text-lg"
              >
                Sign Up Free to Start Tracking! 🚀
              </Button>
            </div>
          )}
        </main>
      </div>

      <AIAssistant />
    </SidebarProvider>
  );
}

