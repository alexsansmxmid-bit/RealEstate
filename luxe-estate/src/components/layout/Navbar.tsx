"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createClient } from "@/utils/supabase/client";
import type { User } from "@supabase/supabase-js";

export default function Navbar() {
  const router = useRouter();
  const supabase = createClient();

  const [user, setUser] = useState<User | null>(null);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [oauthLoading, setOauthLoading] = useState<string | null>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // ── Session listener ─────────────────────────────────────────────────────────
  useEffect(() => {
    // Get initial session
    supabase.auth.getUser().then(({ data }) => setUser(data.user));

    // Listen for auth state changes (login / logout)
    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    return () => listener.subscription.unsubscribe();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // ── Close dropdown on outside click ─────────────────────────────────────────
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  // ── OAuth login ──────────────────────────────────────────────────────────────
  const handleOAuthLogin = async (provider: "google" | "github") => {
    setOauthLoading(provider);
    await supabase.auth.signInWithOAuth({
      provider,
      options: { redirectTo: `${window.location.origin}/auth/callback` },
    });
  };

  // ── Sign out ──────────────────────────────────────────────────────────────────
  const handleSignOut = async () => {
    setDropdownOpen(false);
    await supabase.auth.signOut();
    router.push("/");
    router.refresh();
  };

  // ── Derived display values ───────────────────────────────────────────────────
  const displayName =
    user?.user_metadata?.full_name ||
    user?.email?.split("@")[0] ||
    "My Account";

  const avatarUrl = user?.user_metadata?.avatar_url as string | undefined;
  const initials = displayName.slice(0, 2).toUpperCase();

  return (
    <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">

          {/* Left: logo + nav links */}
          <div className="flex items-center gap-12">
            <Link className="flex items-center gap-2 group" href="/">
              <div className="w-8 h-8 bg-nordic text-white flex items-center justify-center rounded-lg shadow-sm group-hover:bg-mosque transition-colors">
                <span className="material-icons text-xl">villa</span>
              </div>
              <span className="text-2xl font-bold tracking-tight text-nordic font-sf-pro">
                Estates.
              </span>
            </Link>
            <div className="hidden md:flex items-center gap-8 text-[15px] font-medium text-gray-500 font-sf-pro">
              <Link className="hover:text-mosque transition-colors" href="/admin/dashboard">
                Dashboard
              </Link>
              <Link className="text-nordic border-b-2 border-mosque pb-1" href="/search">
                Listings
              </Link>
              <Link className="hover:text-mosque transition-colors" href="/inquiries">
                Inquiries
              </Link>
            </div>
          </div>

          {/* Right: auth area */}
          <div className="flex items-center gap-3">

            {/* Notification bell — only shown when logged in */}
            {user && (
              <button className="p-2 text-gray-400 hover:text-nordic transition-colors relative">
                <span className="material-icons">notifications_none</span>
                <span className="absolute top-2 right-2 w-2 h-2 bg-mosque rounded-full" />
              </button>
            )}

            {user ? (
              /* ── Logged-in: avatar + dropdown ── */
              <div className="relative" ref={dropdownRef}>
                <button
                  id="navbar-user-menu"
                  onClick={() => setDropdownOpen((o) => !o)}
                  className="flex items-center gap-3 pl-4 border-l border-gray-200 focus:outline-none group"
                >
                  <div className="text-right hidden sm:block">
                    <p className="text-sm font-bold text-nordic leading-tight font-sf-pro">
                      {displayName}
                    </p>
                    <p className="text-xs text-gray-500 font-sf-pro">
                      {user.email}
                    </p>
                  </div>
                  {avatarUrl ? (
                    <img
                      alt={displayName}
                      src={avatarUrl}
                      className="w-10 h-10 rounded-full object-cover border-2 border-white shadow-sm group-hover:border-mosque transition-colors"
                    />
                  ) : (
                    <div className="w-10 h-10 rounded-full bg-mosque text-white flex items-center justify-center text-sm font-bold shadow-sm border-2 border-white group-hover:border-mosque transition-colors select-none">
                      {initials}
                    </div>
                  )}
                  <span className="material-icons text-gray-400 text-base hidden sm:block transition-transform duration-200" style={{ transform: dropdownOpen ? "rotate(180deg)" : "rotate(0deg)" }}>
                    expand_more
                  </span>
                </button>

                {/* Dropdown menu */}
                {dropdownOpen && (
                  <div className="absolute right-0 mt-3 w-52 bg-white rounded-2xl shadow-lg border border-gray-100 py-2 animate-in fade-in slide-in-from-top-2 duration-150">
                    <Link
                      href="/profile"
                      onClick={() => setDropdownOpen(false)}
                      className="flex items-center gap-3 px-4 py-2.5 text-sm text-nordic hover:bg-gray-50 transition-colors"
                    >
                      <span className="material-icons text-base text-gray-400">person</span>
                      My Profile
                    </Link>
                    <Link
                      href="/favorites"
                      onClick={() => setDropdownOpen(false)}
                      className="flex items-center gap-3 px-4 py-2.5 text-sm text-nordic hover:bg-gray-50 transition-colors"
                    >
                      <span className="material-icons text-base text-gray-400">favorite_border</span>
                      Saved Properties
                    </Link>
                    <Link
                      href="/admin/dashboard"
                      onClick={() => setDropdownOpen(false)}
                      className="flex items-center gap-3 px-4 py-2.5 text-sm text-nordic hover:bg-gray-50 transition-colors"
                    >
                      <span className="material-icons text-base text-gray-400">dashboard</span>
                      Dashboard
                    </Link>
                    <div className="border-t border-gray-100 mt-1 pt-1">
                      <button
                        id="navbar-signout-btn"
                        onClick={handleSignOut}
                        className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-red-500 hover:bg-red-50 transition-colors"
                      >
                        <span className="material-icons text-base">logout</span>
                        Sign Out
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              /* ── Not logged in: Sign In button + OAuth quick buttons ── */
              <div className="flex items-center gap-2 pl-4 border-l border-gray-200">
                {/* Google quick-login */}
                <button
                  id="navbar-google-login"
                  title="Sign in with Google"
                  onClick={() => handleOAuthLogin("google")}
                  disabled={!!oauthLoading}
                  className="w-9 h-9 flex items-center justify-center rounded-full border border-gray-200 hover:border-mosque hover:shadow-sm transition-all disabled:opacity-50"
                >
                  {oauthLoading === "google" ? (
                    <svg className="animate-spin h-4 w-4 text-gray-400" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                    </svg>
                  ) : (
                    <svg className="w-4 h-4" viewBox="0 0 24 24">
                      <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
                      <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                      <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
                      <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
                    </svg>
                  )}
                </button>

                {/* GitHub quick-login */}
                <button
                  id="navbar-github-login"
                  title="Sign in with GitHub"
                  onClick={() => handleOAuthLogin("github")}
                  disabled={!!oauthLoading}
                  className="w-9 h-9 flex items-center justify-center rounded-full border border-gray-200 hover:border-mosque hover:shadow-sm transition-all disabled:opacity-50"
                >
                  {oauthLoading === "github" ? (
                    <svg className="animate-spin h-4 w-4 text-gray-400" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                    </svg>
                  ) : (
                    <svg className="w-4 h-4 fill-current text-nordic" viewBox="0 0 24 24">
                      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.419-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
                    </svg>
                  )}
                </button>

                {/* Full sign-in button */}
                <Link
                  id="navbar-signin-link"
                  href="/login"
                  className="ml-1 px-4 py-2 bg-nordic text-white text-sm font-semibold rounded-xl hover:bg-mosque transition-colors shadow-sm"
                >
                  Sign In
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
