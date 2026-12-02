import { AlertCircle, Users, MessageSquare } from "lucide-react";
import { Link } from "react-router-dom";
import UserCard from "./UserCard";
import useConnections from "../hooks/useConnections";

export default function Connection() {
  const { connections, isLoading, error } = useConnections();

  return (
    <main className="min-h-screen bg-(--color-background) px-5 py-8 font-sans">
      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(16px);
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
            #F1F5F9 0%,
            #FFFFFF 50%,
            #F1F5F9 100%
          );
          background-size: 800px 100%;
          animation: shimmer 1.4s infinite linear;
        }
      `}</style>

      {/* Header */}
      <div className="mx-auto mb-10 max-w-2xl text-center">
        <div className="flex items-center justify-center gap-3">
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">
            Your Connections
          </h1>

          {connections.length > 0 && !isLoading && (
            <span className="flex h-7 min-w-7 items-center justify-center rounded-full bg-blue-600 px-2 text-sm font-semibold text-white">
              {connections.length}
            </span>
          )}
        </div>

        <p className="mt-2 text-sm text-slate-500">
          People you've successfully connected with.
        </p>
      </div>

      {/* Error State */}
      {error ? (
        <div className="mx-auto flex max-w-md flex-col items-center justify-center rounded-xl border border-red-200 bg-red-50 p-6 text-red-600">
          <AlertCircle className="mb-3 h-8 w-8" />
          <p className="text-sm font-medium text-center">{error}</p>
        </div>
      ) : isLoading ? (
        /* Loading State */
        <div className="mx-auto grid max-w-5xl gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {[...Array(4)].map((_, i) => (
            <div
              key={i}
              className="flex h-80 flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <div className="shimmer-bg mx-auto h-16 w-16 rounded-full" />

              <div className="shimmer-bg mx-auto mt-4 h-4 w-3/4 rounded-full" />

              <div className="shimmer-bg mx-auto mt-2 h-3 w-1/2 rounded-full" />

              <div className="mt-6 space-y-2">
                <div className="shimmer-bg h-3 w-full rounded-full" />
                <div className="shimmer-bg h-3 w-5/6 rounded-full" />
              </div>

              <div className="mt-auto flex pt-5">
                <div className="shimmer-bg h-10 w-full rounded-lg" />
              </div>
            </div>
          ))}
        </div>
      ) : connections.length === 0 ? (
        /* Empty State */
        <div className="mx-auto mt-16 flex max-w-sm flex-col items-center justify-center rounded-2xl border border-slate-200 bg-white p-10 text-center shadow-sm">
          <div className="flex h-20 w-20 items-center justify-center rounded-full bg-blue-50">
            <Users className="h-9 w-9 text-blue-600" />
          </div>

          <h3 className="mt-5 text-xl font-semibold text-slate-900">
            No connections yet
          </h3>

          <p className="mt-2 text-sm leading-relaxed text-slate-500">
            Go say hi to someone in Discover and start building your network!
          </p>

          <Link
            to="/feed"
            className="mt-6 inline-flex items-center justify-center rounded-lg bg-blue-600 px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
          >
            Explore Discover
          </Link>
        </div>
      ) : (
        /* Connections Grid */
        <div className="mx-auto grid max-w-5xl items-stretch gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {connections.map((connection, i) => (
            <div
              key={connection._id}
              style={{
                animation: "fadeInUp 0.5s ease-out both",
                animationDelay: `${i * 70}ms`,
              }}
            >
              <UserCard user={connection} statusText="Connected">
                <Link
                  to={`/chat/${connection._id}`}
                  className="flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
                >
                  <MessageSquare className="h-4 w-4" />
                  Message
                </Link>
              </UserCard>
            </div>
          ))}
        </div>
      )}
    </main>
  );
}