import { useState } from "react";
import { Search, X, Users, AlertCircle } from "lucide-react";
import UserCard from "./UserCard";
import useDebounce from "../hooks/useDebounce";
import useFeedUsers from "../hooks/useFeedUsers";
import useFeedActions from "../hooks/useFeedAction";
import DiscoverSidebar from "./DiscoverSidebar";

export default function Feed() {
  const [search, setSearch] = useState("");

  // Handles search debouncing
  const debouncedSearch = useDebounce(search, 500);

  // Handles fetching developers
  const { users, setUsers, loading, error } = useFeedUsers(debouncedSearch);

  // Handles connection requests
  const { requestLoading, handleRequest } = useFeedActions(setUsers);

  return (
    <main className="min-h-screen w-full min-w-0 overflow-x-hidden bg-(--color-background) px-5 py-8 font-sans">
      <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(16px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes shimmer {
          0% { background-position: -400px 0; }
          100% { background-position: 400px 0; }
        }
        .shimmer-bg {
         background: linear-gradient(
  90deg,
  #F1F5F9 0%,
  #FFFFFF 50%,
  #F1F5F9 100%
);
          background-size: 800px 100%;
          animation: shimmer 1.4s infinite linear;
        }
      `}</style>

      <div className="mx-auto mb-10 max-w-2xl text-center">
        <h1 className="text-3xl font-bold tracking-tight text-(--color-text-primary)">
          Discover Developers
        </h1>

        <p className="mt-2 text-sm text-(--color-text-primary)">
          Find developers, share ideas, and build connections.
        </p>

        <div className="relative mx-auto mt-6 max-w-xl">
          <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-(--color-text-primary)" />

          <input
            type="text"
            placeholder="Search developers by name or skill..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-xl border border-(--color-border) bg-white py-3 pl-12 pr-10 text-sm text-(--color-text-primary) outline-none transition focus:border-(--color-primary) focus:ring-4 focus:ring-blue-500/10"
          />

          {search && (
            <button
              onClick={() => setSearch("")}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-(--color-text-primary) hover:text-(--color-text-primary)"
            >
              <X size={17} />
            </button>
          )}
        </div>
      </div>

      <div className="mx-auto grid max-w-375 grid-cols-1 items-start gap-6 xl:grid-cols-[minmax(0,1fr)_320px]">
        {/* LEFT SIDE: Developers */}
        <section className="min-w-0">
          {error && (
            <div className="mx-auto flex max-w-md flex-col items-center justify-center rounded-xl border border-red-200 bg-red-50 p-6 text-red-600">
              <AlertCircle className="mb-2 h-8 w-8" />
              <p className="text-sm font-medium">{error}</p>
            </div>
          )}

          {loading && !error ? (
            <div className="grid w-full grid-cols-1 items-stretch gap-5 sm:grid-cols-2 2xl:grid-cols-3">
              {[...Array(8)].map((_, i) => (
                <div
                  key={i}
                  className="flex h-80 flex-col rounded-xl border border-(--color-border) bg-white p-5"
                >
                  <div className="shimmer-bg mx-auto h-16 w-16 rounded-full" />
                  <div className="shimmer-bg mx-auto mt-4 h-4 w-3/4 rounded-full" />
                  <div className="shimmer-bg mx-auto mt-2 h-3 w-1/2 rounded-full" />
                  <div className="mt-6 space-y-2">
                    <div className="shimmer-bg h-3 w-full rounded-full" />
                    <div className="shimmer-bg h-3 w-5/6 rounded-full" />
                  </div>
                  <div className="mt-auto flex gap-2 pt-5">
                    <div className="shimmer-bg h-10 flex-1 rounded-lg" />
                    <div className="shimmer-bg h-10 flex-1 rounded-lg" />
                  </div>
                </div>
              ))}
            </div>
          ) : !error && users.length === 0 ? (
            <div className="mx-auto mt-16 flex max-w-sm flex-col items-center rounded-xl border border-(--color-border) bg-white p-10 text-center">
              <Users className="h-10 w-10 text-slate-400" />
              <h3 className="mt-6 text-xl font-bold text-slate-900">
                No developers found
              </h3>
              <p className="mt-2 text-sm text-slate-500">
                {debouncedSearch
                  ? `We couldn't find anyone matching "${debouncedSearch}".`
                  : "You're all caught up! Check back later for new developers."}
              </p>
            </div>
          ) : !error ? (
            <div className="grid w-full grid-cols-1 items-stretch gap-5 sm:grid-cols-2 2xl:grid-cols-3">
              {users.map((user, i) => {
                const isActionLoading = requestLoading === user._id;

                return (
                  <div
                    key={user._id}
                    style={{
                      animation: "fadeInUp 0.5s ease-out both",
                      animationDelay: `${i * 70}ms`,
                    }}
                  >
                    <UserCard user={user} index={i}>
                      <button
                        disabled={isActionLoading}
                        onClick={() => handleRequest("ignored", user._id)}
                        className="flex-1 rounded-lg border border-(--color-border) bg-white px-3 py-2 text-sm font-medium text-[var(--color-text-secondary)] transition hover:bg-slate-50 disabled:opacity-50"
                      >
                        {isActionLoading ? "..." : "Ignore"}
                      </button>

                      <button
                        disabled={isActionLoading}
                        onClick={() => handleRequest("interested", user._id)}
                        className="flex-1 rounded-lg bg-[var(--color-primary)] px-3 py-2 text-sm font-semibold text-white transition hover:bg-[var(--color-primary-hover)] disabled:opacity-50"
                      >
                        {isActionLoading ? "Sending..." : "Interested"}
                      </button>
                    </UserCard>
                  </div>
                );
              })}
            </div>
          ) : null}
        </section>

        {/* RIGHT SIDE: Sidebar */}
        <div className="hidden xl:block">
          <DiscoverSidebar onTopicSelect={setSearch}
          activeTopic={search} />
        </div>
      </div>
    </main>
  );
}
