import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  Compass,
  FileText,
  Users,
  UserRoundCheck,
  Menu,
  X,
  LogOut,
  ChevronDown,
  UserRound,
} from "lucide-react";

import useNavbarAuth from "../hooks/useNavbarAuth";
import { BASE_URL } from "../utils/constants";

export default function Navbar() {
  const location = useLocation();

  const { isLoggedIn, user, handleLogOut } = useNavbarAuth();

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  const navLinks = [
    { name: "Discover", path: "/feed", icon: Compass },
    { name: "Posts", path: "/post", icon: FileText },
    { name: "Requests", path: "/request", icon: Users },
    { name: "Connections", path: "/connection", icon: UserRoundCheck },
  ];

  const isActive = (path) => location.pathname === path;

  const fullName = `${user?.firstName || ""} ${user?.lastName || ""}`.trim();

  const profileImage = user?.profilePic
    ? user.profilePic.startsWith("http")
      ? user.profilePic
      : `${BASE_URL}${user.profilePic}`
    : null;

  const initials =
    `${user?.firstName?.[0] || ""}${user?.lastName?.[0] || ""}`.toUpperCase() ||
    "U";

  if (!isLoggedIn) {
    return (
      <header className="sticky top-0 z-50 border-b border-(--color-border) bg-white">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <Link to="/" className="text-xl font-bold text-slate-900">
            CodeCircle<span className="text-blue-600">.</span>
          </Link>

          <div className="flex items-center gap-5">
            <Link
              to="/login"
              className="text-sm font-medium text-slate-600 hover:text-blue-600"
            >
              Login
            </Link>

            <Link
              to="/signup"
              className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
            >
              Sign up
            </Link>
          </div>
        </nav>
      </header>
    );
  }

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-60 flex-col border-r border-(--color-border) bg-white md:flex">
        <Link
          to="/feed"
          className="flex h-18 items-center border-b border-(--color-border) px-7 text-xl font-bold tracking-tight text-slate-900"
        >
          CodeCircle<span className="text-blue-600">.</span>
        </Link>

        <div className="px-4 pt-8">
          <p className="mb-4 px-3 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
            Workspace
          </p>

          <nav className="space-y-1">
            {navLinks.map(({ name, path, icon: Icon }) => (
              <Link
                key={path}
                to={path}
                className={`flex items-center gap-3 rounded-lg px-3 py-3 text-sm font-medium transition ${
                  isActive(path)
                    ? "bg-blue-50 text-blue-700"
                    : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                }`}
              >
                <Icon size={19} strokeWidth={1.8} />
                {name}
              </Link>
            ))}
          </nav>
        </div>

        <div className="mt-auto border-t border-(--color-border) p-5">
          <p className="text-xs text-slate-400">Your developer community</p>
          <p className="mt-1 text-sm font-semibold text-slate-700">
            Build. Connect. Grow.
          </p>
        </div>
      </aside>

      {/* Topbar */}
      <header className="fixed left-0 right-0 top-0 z-30 flex h-18 items-center justify-between border-b border-[var(--color-border)] bg-white px-5 md:left-60 md:px-8">
        <div className="flex items-center gap-3">
          {/* Mobile menu button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 md:hidden"
            aria-label="Toggle navigation"
          >
            {isMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>

          <span className="text-lg font-bold text-slate-900 md:hidden">
            CodeCircle<span className="text-blue-600">.</span>
          </span>

          <p className="hidden text-sm text-slate-500 md:block">
            Welcome back,{" "}
            <span className="font-semibold text-slate-800">
              {user?.firstName || "Developer"}
            </span>
          </p>
        </div>

        {/* Profile Dropdown */}
        <div className="relative">
          <button
            onClick={() => setIsProfileOpen(!isProfileOpen)}
            className="flex items-center gap-2 rounded-full p-1.5 transition hover:bg-slate-50"
            aria-label="Open profile menu"
            aria-expanded={isProfileOpen}
          >
            {profileImage ? (
              <img
                src={profileImage}
                alt={fullName}
                className="h-9 w-9 rounded-full border border-slate-200 object-cover"
              />
            ) : (
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-100 text-sm font-semibold text-blue-700">
                {initials}
              </div>
            )}

            <ChevronDown size={16} className="hidden text-slate-500 sm:block" />
          </button>

          {isProfileOpen && (
            <div className="absolute right-0 top-12 w-60 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-lg">
              <div className="border-b border-slate-100 px-4 py-3">
                <p className="truncate text-sm font-semibold text-slate-900">
                  {fullName || "Developer"}
                </p>
                <p className="mt-0.5 text-xs text-slate-500">
                  CodeCircle member
                </p>
              </div>

              <div className="p-2">
                <Link
                  to="/profile"
                  onClick={() => setIsProfileOpen(false)}
                  className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-slate-600 transition hover:bg-slate-50 hover:text-blue-600"
                >
                  <UserRound size={17} />
                  My Profile
                </Link>

                <button
                  onClick={async () => {
                    setIsProfileOpen(false);
                    await handleLogOut();
                  }}
                  className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-red-600 transition hover:bg-red-50"
                >
                  <LogOut size={17} />
                  Logout
                </button>
              </div>
            </div>
          )}
        </div>
      </header>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="fixed inset-0 top-[72px] z-40 bg-black/20 md:hidden">
          <aside className="h-full w-72 border-r border-slate-200 bg-white p-5">
            <p className="mb-4 px-3 text-xs font-semibold uppercase tracking-wider text-slate-400">
              Workspace
            </p>

            <nav className="space-y-1">
              {navLinks.map(({ name, path, icon: Icon }) => (
                <Link
                  key={path}
                  to={path}
                  onClick={() => setIsMenuOpen(false)}
                  className={`flex items-center gap-3 rounded-lg px-3 py-3 text-sm font-medium transition ${
                    isActive(path)
                      ? "bg-blue-50 text-blue-700"
                      : "text-slate-600 hover:bg-slate-50"
                  }`}
                >
                  <Icon size={19} />
                  {name}
                </Link>
              ))}
            </nav>
          </aside>
        </div>
      )}
    </>
  );
}
