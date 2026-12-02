import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { ArrowLeft, MoreVertical, UserRound } from "lucide-react";
import { BASE_URL } from "../../utils/constants";

const formatLastSeen = (timestamp) => {
  const date = new Date(timestamp);

  if (Number.isNaN(date.getTime())) return "Offline";

  const diffMinutes = Math.max(
    0,
    Math.floor((Date.now() - date.getTime()) / 60000)
  );

  if (diffMinutes < 1) return "just now";
  if (diffMinutes < 60) return `${diffMinutes} min ago`;

  const diffHours = Math.floor(diffMinutes / 60);

  if (diffHours < 24) return `${diffHours}h ago`;

  return date.toLocaleDateString();
};

const getProfileImageUrl = (profilePic) => {
  if (!profilePic) return null;

  if (profilePic.startsWith("http")) return profilePic;

  return `${BASE_URL}${profilePic}`;
};

export default function ChatHeader({ targetUser, targetUserID, onBack }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  const profileUrl = `/user/${targetUserID}`;

  const fullName = targetUser
    ? `${targetUser.firstName || ""} ${targetUser.lastName || ""}`.trim()
    : "";

  const initials = `${targetUser?.firstName?.[0] || ""}${
    targetUser?.lastName?.[0] || ""
  }`;

  const profileImage = getProfileImageUrl(targetUser?.profilePic);

  const isOnline = targetUser?.isOnline === true;

  const statusText =
    typeof targetUser?.isOnline === "boolean"
      ? isOnline
        ? "Online"
        : targetUser?.lastSeenAt
          ? `Last seen ${formatLastSeen(targetUser.lastSeenAt)}`
          : "Offline"
      : targetUser?.skills?.[0]
        ? `${targetUser.skills[0]} developer`
        : "CodeCircle member";

  return (
    <header className="relative z-20 flex h-[76px] shrink-0 items-center justify-between border-b border-slate-200 bg-white px-3 sm:px-6">
      {/* Left section */}
      <div className="flex min-w-0 items-center gap-2 sm:gap-4">
        <button
          type="button"
          onClick={onBack}
          aria-label="Go back"
          className="-ml-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-slate-500 transition hover:bg-blue-50 hover:text-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <ArrowLeft size={21} />
        </button>

        {/* User information */}
        <button
          type="button"
          onClick={() => navigate(profileUrl)}
          className="flex min-w-0 items-center gap-3 text-left focus:outline-none"
        >
          {/* Avatar */}
          <div className="relative h-11 w-11 shrink-0">
            <div className="h-full w-full overflow-hidden rounded-full border border-slate-200 bg-blue-50">
              {profileImage ? (
                <img
                  src={profileImage}
                  alt={fullName || "User profile"}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-blue-100 text-sm font-bold uppercase text-blue-700">
                  {initials || <UserRound size={20} />}
                </div>
              )}
            </div>

            {typeof targetUser?.isOnline === "boolean" && (
              <span
                className={`absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-white ${
                  isOnline ? "bg-emerald-500" : "bg-slate-400"
                }`}
              />
            )}
          </div>

          {/* Name and status */}
          <div className="min-w-0">
            <p className="truncate text-[15px] font-semibold capitalize tracking-tight text-slate-900 transition hover:text-blue-600">
              {fullName || "Loading..."}
            </p>

            <div className="mt-0.5 flex items-center gap-1.5">
              {isOnline && (
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              )}

              <p
                className={`truncate text-xs ${
                  isOnline
                    ? "font-medium text-emerald-600"
                    : "text-slate-500"
                }`}
              >
                {statusText}
              </p>
            </div>
          </div>
        </button>
      </div>

      {/* Right section */}
      <div className="relative shrink-0">
        <button
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          aria-label="More options"
          aria-expanded={menuOpen}
          className="flex h-10 w-10 items-center justify-center rounded-full text-slate-500 transition hover:bg-slate-100 hover:text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <MoreVertical size={21} />
        </button>

        {menuOpen && (
          <>
            <button
              type="button"
              aria-label="Close menu"
              className="fixed inset-0 z-10 cursor-default"
              onClick={() => setMenuOpen(false)}
            />

            <div className="absolute right-0 top-full z-20 mt-2 w-52 overflow-hidden rounded-xl border border-slate-200 bg-white p-1.5 shadow-xl shadow-slate-200/60">
              <Link
                to={profileUrl}
                onClick={() => setMenuOpen(false)}
                className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-blue-50 hover:text-blue-700"
              >
                <UserRound size={17} />
                View Profile
              </Link>
            </div>
          </>
        )}
      </div>
    </header>
  );
}
