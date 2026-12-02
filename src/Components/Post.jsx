import { useState } from "react";
import {
  Loader2,
  AlertCircle,
  PenSquare,
  MessageSquare,
  Sparkles,
} from "lucide-react";
import PostCard from "./PostCard";
import { BASE_URL } from "../utils/constants";
import usePostData from "../hooks/usePostData";
import useCreatePost from "../hooks/useCreatePost";

export default function Post() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const { posts, setPosts, isLoadingPosts, currentUser } = usePostData();

  const { isPosting, postError, justPostedId, handleCreatePost } =
    useCreatePost(setPosts);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title.trim() || !content.trim()) return;

    handleCreatePost({
      title: title.trim(),
      content: content.trim(),
      resetForm: () => {
        setTitle("");
        setContent("");
      },
    });
  };

  const handlePostUpdated = (updatedPost) => {
    setPosts((prevPosts) =>
      prevPosts.map((post) =>
        post._id === updatedPost._id ? updatedPost : post,
      ),
    );
  };

  const handlePostDeleted = (postId) => {
    setPosts((prevPosts) => prevPosts.filter((post) => post._id !== postId));
  };

  const fullName = `${currentUser?.firstName || ""} ${
    currentUser?.lastName || ""
  }`.trim();

  const initials =
    `${currentUser?.firstName?.[0] || ""}${
      currentUser?.lastName?.[0] || ""
    }`.toUpperCase() || "?";

  const canPublish = title.trim().length > 0 && content.trim().length > 0;

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-8 sm:px-6 lg:py-10">
      <div className="mx-auto max-w-2xl">
        {/* PAGE HEADER */}
        <header className="mb-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700">
            <Sparkles className="h-3.5 w-3.5" />
            Developer Community
          </div>

          <h1 className="mt-4 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Developer Posts
          </h1>

          <p className="mt-2 max-w-lg text-sm leading-6 text-slate-500">
            Share what you're building, exchange ideas, and learn from
            developers in the community.
          </p>
        </header>

        {/* POST COMPOSER */}
        <form
          onSubmit={handleSubmit}
          className="mb-8 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-shadow hover:shadow-md"
        >
          <div className="border-b border-slate-100 px-5 py-4 sm:px-6">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50">
                <PenSquare className="h-4 w-4 text-blue-600" />
              </div>

              <div>
                <h2 className="text-sm font-bold text-slate-900">
                  Create a post
                </h2>
                <p className="mt-0.5 text-xs text-slate-400">
                  Share something valuable with developers
                </p>
              </div>
            </div>
          </div>

          <div className="p-5 sm:p-6">
            {/* CURRENT USER */}
            <div className="mb-5 flex items-center gap-3">
              <div className="h-11 w-11 shrink-0 overflow-hidden rounded-full border border-slate-100 bg-blue-50">
                {currentUser?.profilePic ? (
                  <img
                    src={`${BASE_URL}${currentUser.profilePic}`}
                    alt={fullName || "Your profile"}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center text-sm font-bold text-blue-700">
                    {initials}
                  </div>
                )}
              </div>

              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-slate-900">
                  {fullName || "Your profile"}
                </p>
                <p className="mt-0.5 text-xs text-slate-400">
                  Posting to the developer community
                </p>
              </div>
            </div>

            {/* ERROR */}
            {postError && (
              <div
                role="alert"
                className="mb-4 flex items-start gap-2 rounded-xl border border-red-100 bg-red-50 px-3 py-3 text-sm text-red-600"
              >
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                <span>{postError}</span>
              </div>
            )}

            {/* TITLE */}
            <div className="space-y-3">
              <input
                type="text"
                placeholder="Give your post a title..."
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                disabled={isPosting}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-semibold text-slate-800 outline-none transition placeholder:font-normal placeholder:text-slate-400 hover:border-slate-300 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10 disabled:opacity-50"
              />

              {/* CONTENT */}
              <textarea
                placeholder="What's on your mind? Share your progress, ask a question, or discuss something interesting..."
                value={content}
                onChange={(e) => setContent(e.target.value)}
                disabled={isPosting}
                rows={5}
                className="w-full resize-y rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm leading-7 text-slate-700 outline-none transition placeholder:text-slate-400 hover:border-slate-300 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10 disabled:opacity-50"
              />

              {/* ACTIONS */}
              <div className="flex flex-col-reverse gap-3 border-t border-slate-100 pt-4 sm:flex-row sm:items-center sm:justify-between">
                <span className="text-xs text-slate-400">
                  {content.length} characters
                </span>

                <button
                  type="submit"
                  disabled={isPosting || !canPublish}
                  className="flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-2.5 text-sm font-semibold text-white shadow-sm shadow-blue-600/20 transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {isPosting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Publishing...
                    </>
                  ) : (
                    <>
                      <PenSquare className="h-4 w-4" />
                      Publish post
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </form>

        {/* COMMUNITY UPDATES HEADER */}
        <div className="mb-5 flex items-center justify-between">
          <div>
            <h2 className="text-base font-bold text-slate-900">
              Community updates
            </h2>
            <p className="mt-1 text-xs text-slate-400">
              Latest thoughts and discussions
            </p>
          </div>

          {!isLoadingPosts && (
            <div className="flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1.5">
              <MessageSquare className="h-3.5 w-3.5 text-blue-500" />
              <span className="text-xs font-semibold text-slate-600">
                {posts.length} {posts.length === 1 ? "post" : "posts"}
              </span>
            </div>
          )}
        </div>

        {/* LOADING STATE */}
        {isLoadingPosts ? (
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="animate-pulse rounded-2xl border border-slate-200 bg-white p-5 sm:p-6"
              >
                <div className="flex items-center gap-3">
                  <div className="h-11 w-11 rounded-full bg-slate-100" />

                  <div className="space-y-2">
                    <div className="h-3 w-28 rounded-full bg-slate-100" />
                    <div className="h-2.5 w-20 rounded-full bg-slate-100" />
                  </div>
                </div>

                <div className="mt-6 h-4 w-2/3 rounded-full bg-slate-100" />
                <div className="mt-3 h-3 w-full rounded-full bg-slate-100" />
                <div className="mt-2 h-3 w-5/6 rounded-full bg-slate-100" />
                <div className="mt-2 h-3 w-3/4 rounded-full bg-slate-100" />

                <div className="mt-6 border-t border-slate-100 pt-4">
                  <div className="h-3 w-24 rounded-full bg-slate-100" />
                </div>
              </div>
            ))}
          </div>
        ) : posts.length === 0 ? (
          /* EMPTY STATE */
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-14 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50">
              <MessageSquare className="h-6 w-6 text-blue-600" />
            </div>

            <h3 className="mt-4 text-base font-bold text-slate-900">
              No posts yet
            </h3>

            <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-slate-500">
              The community is waiting for its first update. Share what you're
              working on and start a conversation.
            </p>
          </div>
        ) : (
          /* POSTS LIST */
          <div className="space-y-4">
            {posts.map((post) => (
              <PostCard
                key={post._id}
                post={post}
                userId={currentUser?._id}
                isNew={post._id === justPostedId}
                onPostUpdated={handlePostUpdated}
                onPostDeleted={handlePostDeleted}
              />
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
