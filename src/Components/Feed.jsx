import { useState } from "react";
import {
  Search,
  X,
  Users,
  AlertCircle,
  Compass,
} from "lucide-react";

import UserCard from "./UserCard";
import useDebounce from "../hooks/useDebounce";
import useFeedUsers from "../hooks/useFeedUsers";
import useFeedActions from "../hooks/useFeedAction";
import DiscoverSidebar from "./DiscoverSidebar";

export default function Feed() {
  const [search, setSearch] = useState("");

  const debouncedSearch = useDebounce(search, 500);

  const { users, setUsers, loading, error } =
    useFeedUsers(debouncedSearch);

  const { requestLoading, handleRequest } = useFeedActions(setUsers);

  return (
    <main className="min-h-screen w-full min-w-0 overflow-x-hidden bg-slate-50 px-4 py-8 sm:px-6 lg:px-8">
      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(12px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes shimmer {
          0% {
            background-position: -400px 0;
          }
          100% {
            background-position: 400px 0;
          }
        }

        .shimmer-bg {
          background: linear-gradient(
            90deg,
            #f1f5f9 0%,
            #ffffff 50%,
            #f1f5f9 100%
          );
          background-size: 800px 100%;
          animation: shimmer 1.4s infinite linear;
        }
      `}</style>

      <div className="mx-auto max-w-[1500px]">

        {/* Page Header */}
        <header className="mb-8">
          <div className="flex items-center gap-2 text-sm font-semibold text-blue-600">
            <Compass className="h-4 w-4" />
            Developer Community
          </div>

          <div className="mt-2 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                Discover Developers
              </h1>

              <p className="mt-2 max-w-xl text-sm leading-6 text-slate-500">
                Find people with similar interests, explore their skills,
                and build meaningful connections with fellow developers.
              </p>
            </div>

            {/* Search */}
            <div className="relative w-full lg:max-w-md">
              <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />

              <input
                type="text"
                placeholder="Search by name or skill..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-12 pr-11 text-sm text-slate-700 shadow-sm outline-none transition placeholder:text-slate-400 hover:border-slate-300 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
              />

              {search && (
                <button
                  type="button"
                  onClick={() => setSearch("")}
                  aria-label="Clear search"
                  className="absolute right-4 top-1/2 -translate-y-1/2 rounded-md p-1 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
                >
                  <X size={17} />
                </button>
              )}
            </div>
          </div>
        </header>

        {/* Main Layout */}
        <div className="grid grid-cols-1 items-start gap-6 xl:grid-cols-[minmax(0,1fr)_320px]">

          {/* Developer Results */}
          <section className="min-w-0">

            {/* Error State */}
            {error && (
              <div className="flex flex-col items-center justify-center rounded-2xl border border-red-100 bg-white px-6 py-12 text-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-red-50">
                  <AlertCircle className="h-6 w-6 text-red-500" />
                </div>

                <h3 className="mt-4 font-semibold text-slate-900">
                  Something went wrong
                </h3>

                <p className="mt-2 text-sm text-red-500">
                  {error}
                </p>
              </div>
            )}

            {/* Loading State */}
            {loading && !error ? (
              <div className="grid grid-cols-1 items-stretch gap-5 sm:grid-cols-2 2xl:grid-cols-3">
                {[...Array(6)].map((_, i) => (
                  <div
                    key={i}
                    className="flex min-h-[310px] flex-col rounded-2xl border border-slate-200 bg-white p-5"
                  >
                    <div className="shimmer-bg mx-auto h-16 w-16 rounded-full" />

                    <div className="shimmer-bg mx-auto mt-4 h-4 w-3/4 rounded-full" />

                    <div className="shimmer-bg mx-auto mt-2 h-3 w-1/2 rounded-full" />

                    <div className="mt-6 space-y-3">
                      <div className="shimmer-bg h-3 w-full rounded-full" />
                      <div className="shimmer-bg h-3 w-5/6 rounded-full" />
                    </div>

                    <div className="mt-auto flex gap-3 pt-6">
                      <div className="shimmer-bg h-10 flex-1 rounded-xl" />
                      <div className="shimmer-bg h-10 flex-1 rounded-xl" />
                    </div>
                  </div>
                ))}
              </div>
            ) : !error && users.length === 0 ? (

              /* Empty State */
              <div className="flex min-h-[350px] flex-col items-center justify-center rounded-2xl border border-slate-200 bg-white px-6 py-12 text-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-50">
                  <Users className="h-8 w-8 text-blue-600" />
                </div>

                <h3 className="mt-5 text-lg font-bold text-slate-900">
                  No developers found
                </h3>

                <p className="mt-2 max-w-sm text-sm leading-6 text-slate-500">
                  {debouncedSearch
                    ? `We couldn't find anyone matching "${debouncedSearch}". Try searching with another name or skill.`
                    : "You're all caught up! Check back later for new developers."}
                </p>

                {search && (
                  <button
                    type="button"
                    onClick={() => setSearch("")}
                    className="mt-5 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
                  >
                    Clear search
                  </button>
                )}
              </div>
            ) : !error ? (

              /* Developer Cards */
              <div className="grid grid-cols-1 items-stretch gap-5 sm:grid-cols-2 2xl:grid-cols-3">
                {users.map((user, i) => {
                  const isActionLoading = requestLoading === user._id;

                  return (
                    <div
                      key={user._id}
                      style={{
                        animation: "fadeInUp 0.4s ease-out both",
                        animationDelay: `${Math.min(i * 60, 360)}ms`,
                      }}
                    >
                      <UserCard user={user} index={i}>
                        <button
                          type="button"
                          disabled={isActionLoading}
                          onClick={() =>
                            handleRequest("ignored", user._id)
                          }
                          className="flex-1 rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm font-semibold text-slate-600 transition hover:border-slate-300 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                          {isActionLoading ? "..." : "Ignore"}
                        </button>

                        <button
                          type="button"
                          disabled={isActionLoading}
                          onClick={() =>
                            handleRequest("interested", user._id)
                          }
                          className="flex-1 rounded-xl bg-blue-600 px-3 py-2.5 text-sm font-semibold text-white shadow-sm shadow-blue-600/20 transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                          {isActionLoading ? "Sending..." : "Connect"}
                        </button>
                      </UserCard>
                    </div>
                  );
                })}
              </div>
            ) : null}
          </section>

          {/* Sidebar */}
          <aside className="min-w-0">
            <DiscoverSidebar
              onTopicSelect={setSearch}
              activeTopic={search}
            />
          </aside>
        </div>
      </div>
    </main>
  );
}
