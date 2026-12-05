import { useEffect, useRef } from "react";
import {
  Loader2,
  AlertCircle,
  MessageSquare,
  MessageCircle,
} from "lucide-react";

import MessageBubble from "./MessageBubble";

export default function MessageList({
  messages,
  currentUserId,
  currentUser,
  targetUser,
  isLoading,
  error,
  onRetry,
}) {
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  if (isLoading) {
    return (
      <div className="flex min-h-0 flex-1 flex-col items-center justify-center gap-3 bg-slate-50">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50">
          <Loader2 className="h-6 w-6 animate-spin text-blue-600" />
        </div>
        <p className="text-sm font-medium text-slate-500">
          Loading conversation...
        </p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex min-h-0 flex-1 flex-col items-center justify-center gap-3 bg-slate-50 px-6 text-center">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-red-50">
          <AlertCircle className="h-6 w-6 text-red-500" />
        </div>

        <div>
          <p className="font-semibold text-slate-800">
            Couldn't load messages
          </p>
          <p className="mt-1 max-w-xs text-sm text-slate-500">
            {error}
          </p>
        </div>

        <button
          type="button"
          onClick={onRetry}
          className="rounded-lg bg-blue-600 px-5 py-2 text-sm font-semibold text-white transition hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
        >
          Try again
        </button>
      </div>
    );
  }

  if (messages.length === 0) {
    return (
      <div className="flex min-h-0 flex-1 flex-col items-center justify-center bg-slate-50 px-6 text-center">
        <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl border border-blue-100 bg-white shadow-sm">
          <MessageSquare className="h-7 w-7 text-blue-600" />
        </div>

        <h3 className="text-lg font-semibold tracking-tight text-slate-900">
          Start a conversation
        </h3>

        <p className="mt-2 max-w-sm text-sm leading-6 text-slate-500">
          Every great collaboration starts with a conversation. Say hello,
          discuss a project, or share an idea with this developer.
        </p>

        <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-500">
          <MessageCircle size={14} className="text-blue-500" />
          Your conversation starts here
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-0 flex-1 overflow-y-auto bg-slate-50 px-3 py-5 sm:px-6 sm:py-6">
      <div className="mx-auto flex w-full max-w-4xl flex-col gap-4">
        {messages.map((msg, index) => {
          const isOwn =
            String(msg.senderId) === String(currentUserId);

          const profilePic = isOwn
            ? currentUser?.profilePic
            : targetUser?.profilePic;

          return (
            <MessageBubble
  key={msg._id || index}
  message={msg}
  isOwn={isOwn}
  profilePic={profilePic}
  userName={
    isOwn
      ? `${currentUser?.firstName || ""} ${currentUser?.lastName || ""}`
      : `${targetUser?.firstName || ""} ${targetUser?.lastName || ""}`
  }
/>
          );
        })}
      </div>

      <div ref={bottomRef} />
    </div>
  );
}
