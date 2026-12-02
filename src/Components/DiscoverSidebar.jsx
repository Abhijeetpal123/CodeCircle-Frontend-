import { Link } from "react-router-dom";
import { CalendarDays, ExternalLink, RefreshCw } from "lucide-react";

import useRecentPosts from "../hooks/useRecentPosts";
import useTechNews from "../hooks/useTechNews";
import { BASE_URL } from "../utils/constants";

export default function DiscoverSidebar() {
  const { recentPosts, loading } = useRecentPosts();
  const {
    news,
    loading: newsLoading,
    refreshing,
    error: newsError,
    refreshNews,
    lastUpdated,
  } = useTechNews();

  return (
    <aside className="space-y-5">
      {/* Recent Discussions */}
      <section className="rounded-xl border border-(--color-border) bg-white p-5">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="font-semibold text-slate-900">Recent Discussions</h2>

          <Link
            to="/post"
            className="text-xs font-medium text-blue-600 hover:text-blue-700"
          >
            View all
          </Link>
        </div>

        {loading ? (
          <p className="text-sm text-slate-400">Loading discussions...</p>
        ) : recentPosts.length === 0 ? (
          <p className="text-sm text-slate-500">
            No discussions yet. Start the first one!
          </p>
        ) : (
          <div className="space-y-4">
            {recentPosts.map((post) => (
              <div
                key={post._id}
                className="border-b border-slate-100 pb-3 last:border-0 last:pb-0"
              >
                <div className="flex items-center gap-2">
                  {post.createdBy?.profilePic ? (
                    <img
                      src={
                        post.createdBy.profilePic.startsWith("http")
                          ? post.createdBy.profilePic
                          : `${BASE_URL}${post.createdBy.profilePic}`
                      }
                      alt=""
                      className="h-7 w-7 rounded-full object-cover"
                    />
                  ) : (
                    <div className="flex h-7 w-7 items-center justify-center rounded-full bg-blue-100 text-xs font-semibold text-blue-700">
                      {post.createdBy?.firstName?.[0] || "D"}
                    </div>
                  )}

                  <span className="text-xs font-medium text-slate-600">
                    {post.createdBy?.firstName || "Developer"}
                  </span>
                </div>

                <Link
                  to="/post"
                  className="mt-2 block text-sm font-semibold text-slate-800 hover:text-blue-600"
                >
                  {post.title}
                </Link>

                <p className="mt-1 line-clamp-2 text-xs leading-5 text-slate-500">
                  {post.content}
                </p>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Tech Pulse */}
      <section className="rounded-xl border border-(--color-border) bg-white p-5">
        <div className="mb-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 animate-pulse rounded-full bg-green-500" />

            <h2 className="font-semibold text-slate-900">Tech Pulse</h2>
          </div>

          {lastUpdated && (
            <p className="mb-3 text-xs text-slate-400">
              Last updated: {lastUpdated.toLocaleTimeString("en-IN")}
            </p>
          )}
          <button
            onClick={refreshNews}
            disabled={refreshing || newsLoading}
            className="flex items-center gap-1.5 text-xs font-medium text-slate-500 transition hover:text-blue-600 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <RefreshCw size={13} className={refreshing ? "animate-spin" : ""} />

            {refreshing ? "Refreshing..." : "Refresh"}
          </button>
        </div>

        {newsLoading ? (
          <p className="text-sm text-slate-400">Loading latest news...</p>
        ) : newsError ? (
          <p className="text-sm text-red-500">{newsError}</p>
        ) : news.length === 0 ? (
          <p className="text-sm text-slate-500">No news available right now.</p>
        ) : (
          <div className="space-y-4">
            {news.slice(0, 5).map((article) => {
              const publishedDate = article.publishedAt
                ? new Date(article.publishedAt)
                : null;

              const formattedDate =
                publishedDate && !Number.isNaN(publishedDate.getTime())
                  ? publishedDate.toLocaleDateString("en-IN", {
                      day: "numeric",
                      month: "short",
                    })
                  : null;

              return (
                <article
                  key={article.id || article.link}
                  className="border-b border-slate-100 pb-3 last:border-0 last:pb-0"
                >
                  <a
                    href={article.link}
                    className="group flex items-start justify-between gap-2"
                    onClick={() =>
                      console.log("Article clicked:", article.link)
                    }
                  >
                    <h3 className="text-sm font-medium leading-5 text-slate-800 transition group-hover:text-blue-600">
                      {article.title}
                    </h3>

                    <ExternalLink
                      size={14}
                      className="mt-1 shrink-0 text-slate-400 group-hover:text-blue-600"
                    />
                  </a>

                  <p className="mt-1 line-clamp-2 text-xs leading-5 text-slate-500">
                    {article.description}
                  </p>

                  <div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-slate-400">
                    <span className="font-medium text-blue-600">
                      {article.category}
                    </span>

                    <span>·</span>

                    <span>{article.source}</span>

                    {formattedDate && (
                      <>
                        <span>·</span>
                        <span>{formattedDate}</span>
                      </>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      {/* Developer Events */}
      <section className="rounded-xl border border-(--color-border) bg-white p-5">
        <div className="mb-3 flex items-center gap-2">
          <CalendarDays size={18} className="text-blue-600" />

          <h2 className="font-semibold text-slate-900">Developer Events</h2>
        </div>

        <p className="text-sm leading-5 text-slate-500">
          Discover upcoming hackathons, coding competitions and developer
          events.
        </p>

        <p className="mt-3 text-xs text-slate-400">
          Event listings coming soon.
        </p>
      </section>
    </aside>
  );
}
