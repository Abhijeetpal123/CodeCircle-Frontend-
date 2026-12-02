import axios from "axios";
import { useState } from "react";
import { BASE_URL } from "../utils/constants";
import {
  Pencil,
  Trash2,
  Loader2,
  MoreHorizontal,
  X,
  AlertTriangle,
} from "lucide-react";

const CONTENT_PREVIEW_LENGTH = 240;

export default function PostCard({
  post,
  userId,
  isNew,
  onPostUpdated,
  onPostDeleted,
}) {
  const [editMode, setEditMode] = useState(false);
  const [editTitle, setEditTitle] = useState(post.title || "");
  const [editContent, setEditContent] = useState(post.content || "");

  const [isSaving, setIsSaving] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [actionError, setActionError] = useState("");

  const author = post.createdBy;

  // Support both populated createdBy objects and plain MongoDB IDs.
  const authorId =
    typeof author === "object" && author !== null
      ? author._id
      : author;

  const isOwner = String(authorId) === String(userId);

  const authorDetails =
    typeof author === "object" && author !== null ? author : null;

  const fullName = `${authorDetails?.firstName || ""} ${
    authorDetails?.lastName || ""
  }`.trim();

  const initials =
    `${authorDetails?.firstName?.[0] || ""}${
      authorDetails?.lastName?.[0] || ""
    }`.toUpperCase() || "?";

  const isLongPost =
    (post.content || "").length > CONTENT_PREVIEW_LENGTH;

  const displayContent =
    isExpanded || !isLongPost
      ? post.content
      : `${post.content.slice(0, CONTENT_PREVIEW_LENGTH)}…`;

  const formattedDate = post.createdAt
    ? new Date(post.createdAt).toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
      })
    : "";

  // EDIT POST
  const handleEdit = async () => {
    if (!editTitle.trim() || !editContent.trim()) return;

    setIsSaving(true);
    setActionError("");

    try {
      const response = await axios.patch(
        `${BASE_URL}/post/${post._id}`,
        {
          title: editTitle.trim(),
          content: editContent.trim(),
        },
        {
          withCredentials: true,
        }
      );

      const updatedPost = response.data.data;

      if (!updatedPost) {
        throw new Error("The server returned an invalid post response.");
      }

      // Only use createdBy from the API if it is a populated object.
      // If the API returns only an ID, preserve the original author.
      const updatedAuthor =
        updatedPost.createdBy &&
        typeof updatedPost.createdBy === "object"
          ? updatedPost.createdBy
          : post.createdBy;

      const mergedPost = {
        ...post,
        ...updatedPost,
        createdBy: updatedAuthor,
        createdAt: updatedPost.createdAt || post.createdAt,
      };

      onPostUpdated(mergedPost);

      setEditMode(false);
    } catch (err) {
      console.error(
        "Failed to update post:",
        err.response?.data || err.message
      );

      setActionError(
        err.response?.data?.message ||
          err.message ||
          "Unable to update post. Please try again."
      );
    } finally {
      setIsSaving(false);
    }
  };

  // DELETE POST
  const handleDelete = async () => {
    setIsDeleting(true);
    setActionError("");

    try {
      await axios.delete(`${BASE_URL}/post/${post._id}`, {
        withCredentials: true,
      });

      onPostDeleted(post._id);
    } catch (err) {
      console.error(
        "Failed to delete post:",
        err.response?.data || err.message
      );

      setActionError(
        err.response?.data?.message ||
          "Unable to delete post. Please try again."
      );

      setIsDeleting(false);
      setShowDeleteConfirm(false);
    }
  };

  const cancelEdit = () => {
    setEditTitle(post.title || "");
    setEditContent(post.content || "");
    setActionError("");
    setEditMode(false);
  };

  return (
    <>
      <article
        className={`rounded-2xl border bg-white p-5 shadow-sm transition-all duration-300 sm:p-6 ${
          isNew
            ? "border-blue-400 ring-4 ring-blue-500/10"
            : "border-slate-200 hover:border-slate-300 hover:shadow-md"
        }`}
      >
        {editMode ? (
          /* EDIT MODE */
          <div className="space-y-4">
            <div>
              <label className="mb-2 block text-xs font-semibold text-slate-600">
                Post title
              </label>

              <input
                type="text"
                value={editTitle}
                onChange={(e) => setEditTitle(e.target.value)}
                disabled={isSaving}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-semibold text-slate-800 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10 disabled:opacity-50"
              />
            </div>

            <div>
              <label className="mb-2 block text-xs font-semibold text-slate-600">
                Post content
              </label>

              <textarea
                value={editContent}
                onChange={(e) => setEditContent(e.target.value)}
                disabled={isSaving}
                rows={5}
                className="w-full resize-y rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm leading-6 text-slate-700 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10 disabled:opacity-50"
              />
            </div>

            {actionError && (
              <p className="rounded-lg border border-red-100 bg-red-50 px-3 py-2 text-sm text-red-600">
                {actionError}
              </p>
            )}

            <div className="flex flex-col-reverse gap-3 sm:flex-row">
              <button
                type="button"
                onClick={cancelEdit}
                disabled={isSaving}
                className="flex-1 rounded-xl border border-slate-200 px-5 py-2.5 text-sm font-semibold text-slate-600 transition hover:bg-slate-50 disabled:opacity-50"
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={handleEdit}
                disabled={
                  isSaving ||
                  !editTitle.trim() ||
                  !editContent.trim()
                }
                className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {isSaving ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Saving...
                  </>
                ) : (
                  "Save changes"
                )}
              </button>
            </div>
          </div>
        ) : (
          /* NORMAL POST */
          <>
            {/* Author Header */}
            <div className="flex items-start justify-between gap-3">
              <div className="flex min-w-0 items-center gap-3">
                <div className="h-11 w-11 shrink-0 overflow-hidden rounded-full border border-slate-100 bg-blue-50">
                  {authorDetails?.profilePic ? (
                    <img
                      src={`${BASE_URL}${authorDetails.profilePic}`}
                      alt={fullName || "User"}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center text-sm font-bold text-blue-700">
                      {initials}
                    </div>
                  )}
                </div>

                <div className="min-w-0">
                  <p className="truncate text-sm font-bold text-slate-900">
                    {fullName || "Developer"}
                  </p>

                  {formattedDate && (
                    <p className="mt-1 text-xs text-slate-400">
                      {formattedDate}
                    </p>
                  )}
                </div>
              </div>

              {isOwner && (
                <div className="flex shrink-0 items-center gap-1">
                  <button
                    type="button"
                    onClick={() => {
                      setEditTitle(post.title || "");
                      setEditContent(post.content || "");
                      setActionError("");
                      setEditMode(true);
                    }}
                    aria-label="Edit post"
                    className="rounded-lg p-2 text-slate-400 transition hover:bg-blue-50 hover:text-blue-600"
                  >
                    <Pencil className="h-4 w-4" />
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setActionError("");
                      setShowDeleteConfirm(true);
                    }}
                    disabled={isDeleting}
                    aria-label="Delete post"
                    className="rounded-lg p-2 text-slate-400 transition hover:bg-red-50 hover:text-red-600 disabled:opacity-50"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              )}
            </div>

            {/* Post Content */}
            <div className="mt-5">
              <h3 className="text-base font-bold leading-6 text-slate-900 sm:text-lg">
                {post.title}
              </h3>

              <p className="mt-2 whitespace-pre-line break-words text-sm leading-7 text-slate-600">
                {displayContent}
              </p>

              {isLongPost && (
                <button
                  type="button"
                  onClick={() =>
                    setIsExpanded((expanded) => !expanded)
                  }
                  className="mt-2 text-sm font-semibold text-blue-600 transition hover:text-blue-700"
                >
                  {isExpanded ? "Show less" : "Read more"}
                </button>
              )}
            </div>

            {actionError && (
              <p className="mt-4 rounded-lg border border-red-100 bg-red-50 px-3 py-2 text-sm text-red-600">
                {actionError}
              </p>
            )}

            {/* Post Footer */}
            <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
              <span className="text-xs font-medium text-slate-400">
                Community post
              </span>

              <MoreHorizontal className="h-5 w-5 text-slate-300" />
            </div>
          </>
        )}
      </article>

      {/* CUSTOM DELETE CONFIRMATION */}
      {showDeleteConfirm && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/40 px-4 py-6 backdrop-blur-sm"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget && !isDeleting) {
              setShowDeleteConfirm(false);
            }
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby={`delete-title-${post._id}`}
            className="w-full max-w-sm rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl"
          >
            <div className="flex items-start justify-between">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-red-50">
                <AlertTriangle className="h-6 w-6 text-red-600" />
              </div>

              <button
                type="button"
                onClick={() => setShowDeleteConfirm(false)}
                disabled={isDeleting}
                aria-label="Close confirmation"
                className="rounded-lg p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700 disabled:opacity-50"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <h3
              id={`delete-title-${post._id}`}
              className="mt-5 text-lg font-bold text-slate-900"
            >
              Delete this post?
            </h3>

            <p className="mt-2 text-sm leading-6 text-slate-500">
              This action cannot be undone. Your post will be permanently
              removed from the community.
            </p>

            {actionError && (
              <p className="mt-4 rounded-lg border border-red-100 bg-red-50 px-3 py-2 text-sm text-red-600">
                {actionError}
              </p>
            )}

            <div className="mt-6 flex gap-3">
              <button
                type="button"
                onClick={() => setShowDeleteConfirm(false)}
                disabled={isDeleting}
                className="flex-1 rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-600 transition hover:bg-slate-50 disabled:opacity-50"
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={handleDelete}
                disabled={isDeleting}
                className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-red-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isDeleting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Deleting...
                  </>
                ) : (
                  "Delete post"
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
