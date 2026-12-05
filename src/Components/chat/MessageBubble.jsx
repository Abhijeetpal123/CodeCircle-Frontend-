
import { BASE_URL } from "../../utils/constants";

const getProfileImageUrl = (profilePic) => {
  if (!profilePic) return null;

  if (profilePic.startsWith("http")) {
    return profilePic;
  }

  return `${BASE_URL}${profilePic}`;
};

const getInitial = (name, fallback = "U") => {
  return name?.trim()?.[0]?.toUpperCase() || fallback;
};

export default function MessageBubble({
  message,
  isOwn,
  profilePic,
  userName,
}) {
  const imageUrl = getProfileImageUrl(profilePic);
  const initials = getInitial(userName);

  const formattedTime = message.createdAt
    ? new Date(message.createdAt).toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      })
    : null;

  return (
    <div
      className={`flex items-end gap-2.5 ${
        isOwn ? "justify-end" : "justify-start"
      }`}
    >
      {/* Received message avatar */}
      {!isOwn && (
        <div className="mb-5 h-8 w-8 shrink-0 overflow-hidden rounded-full border border-slate-200 bg-blue-50">
          {imageUrl ? (
            <img
              src={imageUrl}
              alt={`${userName || "User"} avatar`}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center text-xs font-semibold text-blue-700">
              {initials}
            </div>
          )}
        </div>
      )}

      {/* Message content */}
      <div className="min-w-0 max-w-[82%] sm:max-w-[70%] md:max-w-[65%]">
        <div
          className={`break-words whitespace-pre-wrap px-4 py-3 text-[14px] leading-relaxed shadow-sm sm:text-[15px] ${
            isOwn
              ? "rounded-2xl rounded-br-md bg-blue-600 text-white shadow-blue-100"
              : "rounded-2xl rounded-bl-md border border-slate-200 bg-white text-slate-800 shadow-slate-100"
          }`}
        >
          {message.text}
        </div>

        {formattedTime && (
          <p
            className={`mt-1.5 px-1 text-[10px] font-medium tracking-wide text-slate-400 sm:text-[11px] ${
              isOwn ? "text-right" : "text-left"
            }`}
          >
            {formattedTime}
          </p>
        )}
      </div>

      {/* Sent message avatar */}
      {isOwn && (
        <div className="mb-5 h-8 w-8 shrink-0 overflow-hidden rounded-full border border-slate-200 bg-blue-50">
          {imageUrl ? (
            <img
              src={imageUrl}
              alt={`${userName || "Your"} avatar`}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center text-xs font-semibold text-blue-700">
              {initials}
            </div>
          )}
        </div>
      )}
    </div>
  );
}