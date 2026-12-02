import { UserCheck, AlertCircle, Inbox } from "lucide-react";
import UserCard from "./UserCard";
import useReceivedRequests from "../hooks/useReceivedRequests";
import useRequestActions from "../hooks/useRequestActions";

export default function Request() {
  const { requests, setRequests, loading, error } = useReceivedRequests();

  const { reviewLoading, handleReview } = useRequestActions(setRequests);

  return (
    <main className="min-h-screen bg-(--color-background) px-5 py-8 font-sans">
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
          background: linear-gradient(90deg, #EAE1D3 0%, #FBF6EF 50%, #EAE1D3 100%);
          background-size: 800px 100%;
          animation: shimmer 1.4s infinite linear;
        }
      `}</style>

      <div className="mx-auto mb-10 max-w-md text-center group">
        <div className="mb-2 flex items-center justify-center gap-3">
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">
            Connection Requests
          </h1>
          {requests.length > 0 && !loading && (
            <span className="flex h-7 min-w-7 items-center justify-center rounded-full bg-blue-600 px-2 text-sm font-semibold text-white">
              {requests.length}
            </span>
          )}
        </div>
        <p className="mt-2 text-sm text-slate-500">
          Review people who want to connect and collaborate with you.
        </p>
      </div>

      {error && (
        <div className="mx-auto flex max-w-md flex-col items-center justify-center rounded-xl border border-[#C4483D]/20 bg-[#C4483D]/5 p-6 text-[#C4483D]">
          <AlertCircle className="mb-2 h-8 w-8 animate-bounce" />
          <p className="text-sm font-medium">{error}</p>
        </div>
      )}

      {loading && !error ? (
        <div className="mx-auto grid max-w-5xl items-stretch gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {[...Array(4)].map((_, i) => (
            <div
              key={i}
              className="flex h-80 flex-col rounded-3xl bg-white p-5 shadow-sm border border-[#EAE1D3]/50"
            >
              <div className="shimmer-bg mx-auto h-16 w-16 rounded-full" />
              <div className="shimmer-bg mx-auto mt-4 h-4 w-3/4 rounded-full" />
              <div className="shimmer-bg mx-auto mt-2 h-3 w-1/2 rounded-full" />
              <div className="mt-6 space-y-2">
                <div className="shimmer-bg h-3 w-full rounded-full" />
                <div className="shimmer-bg h-3 w-5/6 rounded-full" />
              </div>
              <div className="mt-auto flex gap-2 pt-5">
                <div className="shimmer-bg h-10 flex-1 rounded-xl" />
                <div className="shimmer-bg h-10 flex-1 rounded-xl" />
              </div>
            </div>
          ))}
        </div>
      ) : !error && requests.length === 0 ? (
        <div className="mx-auto mt-16 flex max-w-sm flex-col items-center justify-center rounded-2xl border border-slate-200 bg-white p-10 text-center shadow-sm">
          <div className="flex h-20 w-20 items-center justify-center rounded-full bg-blue-50">
            <Inbox className="h-9 w-9 text-blue-600" />
          </div>
<h3 className="mt-5 text-xl font-semibold text-slate-900">
  Inbox Zero
</h3>
         <p className="mt-2 text-sm leading-relaxed text-slate-500">
  No pending requests right now — you're all caught up.
</p>
        </div>
      ) : (
        <div className="mx-auto grid max-w-5xl items-stretch gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {requests.map((request, i) => {
            const isActionLoading = reviewLoading === request._id;

            return (
              <div
                key={request._id}
                style={{
                  animation: "fadeInUp 0.5s ease-out both",
                  animationDelay: `${i * 70}ms`,
                }}
              >
                <UserCard
                  user={request.fromUserId}
                  statusText="Wants to connect"
                >
                  <button
                    disabled={isActionLoading}
                    onClick={() => handleReview("rejected", request._id)}
                   className="flex-1 rounded-lg border border-slate-200 px-3 py-2.5 text-sm font-medium text-slate-600 transition hover:border-red-200 hover:bg-red-50 hover:text-red-600 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {isActionLoading ? "..." : "Reject"}
                  </button>
                  <button
                    disabled={isActionLoading}
                    onClick={() => handleReview("accepted", request._id)}
                    className="flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-blue-600 px-3 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {isActionLoading ? (
                      "Saving..."
                    ) : (
                      <>
                        <UserCheck className="h-4 w-4" /> Accept
                      </>
                    )}
                  </button>
                </UserCard>
              </div>
            );
          })}
        </div>
      )}
    </main>
  );
}
