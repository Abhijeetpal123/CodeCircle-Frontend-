import { Link } from "react-router-dom";
import { MessageSquare, ArrowUpRight, Code2, CalendarDays } from "lucide-react";

import useRecentPosts from "../hooks/useRecentPosts";
import { BASE_URL } from "../utils/constants";

const techTopics = [
  "React.js",
  "JavaScript",
  "Node.js",
  "Next.js",
  "TypeScript",
  "Artificial Intelligence",
];

export default function DiscoverSidebar({ onTopicSelect, activeTopic }) {
  const { recentPosts, loading } = useRecentPosts();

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

      {/* Tech Radar */}
      <section className="rounded-xl border border-[var(--color-border)] bg-white p-5">
        <div className="mb-4 flex items-center gap-2">
          <Code2 size={18} className="text-blue-600" />
          <h2 className="font-semibold text-slate-900">Tech Radar</h2>
        </div>

        <p className="mb-3 text-xs text-slate-500">
          Explore developers by technology
        </p>

        <div className="flex flex-wrap gap-2">
          {techTopics.map((topic) => (
            <button
              key={topic}
              type="button"
              onClick={() => onTopicSelect(topic)}
              className={`rounded-md border px-2.5 py-1.5 text-xs font-medium transition ${
                activeTopic === topic
                  ? "border-blue-600 bg-blue-600 text-white"
                  : "border-slate-200 bg-slate-50 text-slate-600 hover:border-blue-200 hover:bg-blue-50 hover:text-blue-600"
              }`}
            >
              {topic}
            </button>
          ))}
        </div>
      </section>

      {/* Upcoming Hackathons */}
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
