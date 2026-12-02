
import { Camera, Loader2, Trash2 } from "lucide-react";

export default function ProfilePhoto({
  profile,
  displayImageSrc,
  avatarColor,
  setIsPhotoOpen,
  handleFileSelect,
  uploadError,
  removeError,
  selectedFile,
  cancelPhotoSelection,
  uploading,
  handleProfilePhotoUpload,
  isRemoving,
  handleRemovePhoto,
}) {
  return (
    <div className="flex flex-col items-center">
      <div className="group relative">
        {displayImageSrc ? (
          <button
            type="button"
            onClick={() => setIsPhotoOpen(true)}
            aria-label="View profile photo"
            className="block h-28 w-28 overflow-hidden rounded-full border-4 border-white shadow-md transition duration-200 group-hover:ring-4 group-hover:ring-blue-100"
          >
            <img
              src={displayImageSrc}
              alt={`${profile?.firstName || ""} ${profile?.lastName || ""}`}
              className="h-full w-full object-cover"
            />
          </button>
        ) : (
          <div
            className="flex h-28 w-28 items-center justify-center rounded-full border-4 border-white text-3xl font-bold text-white shadow-md transition duration-200 group-hover:ring-4 group-hover:ring-blue-100"
            style={{ backgroundColor: avatarColor || "#2563EB" }}
          >
            {profile?.firstName?.[0]}
            {profile?.lastName?.[0]}
          </div>
        )}

        {/* Change Photo */}
        <label
          aria-label="Change profile photo"
          className="absolute bottom-0 right-0 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border-[3px] border-white bg-blue-600 text-white shadow-md transition-transform hover:scale-105 hover:bg-blue-700"
        >
          <Camera className="h-4 w-4" />

          <input
            type="file"
            accept="image/png,image/jpeg,image/webp"
            className="hidden"
            onChange={handleFileSelect}
          />
        </label>
      </div>

      {/* Upload / Remove Errors */}
      {(uploadError || removeError) && (
        <p
          role="alert"
          className="mt-4 text-xs font-medium text-red-600"
        >
          {uploadError || removeError}
        </p>
      )}

      {/* Selected Photo Actions */}
      {selectedFile ? (
        <div className="mt-5 flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 p-1.5">
          <button
            type="button"
            onClick={cancelPhotoSelection}
            disabled={uploading}
            className="rounded-full px-4 py-1.5 text-xs font-semibold text-slate-600 transition hover:bg-slate-200 hover:text-slate-900 disabled:opacity-50"
          >
            Cancel
          </button>

          <button
            type="button"
            onClick={handleProfilePhotoUpload}
            disabled={uploading}
            className="flex items-center gap-1.5 rounded-full bg-blue-600 px-4 py-1.5 text-xs font-semibold text-white shadow-sm transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {uploading ? (
              <>
                <Loader2 className="h-3 w-3 animate-spin" />
                Uploading...
              </>
            ) : (
              "Save photo"
            )}
          </button>
        </div>
      ) : profile?.profilePic ? (
        /* Remove Photo */
        <button
          type="button"
          onClick={handleRemovePhoto}
          disabled={isRemoving}
          className="mt-4 flex items-center gap-1.5 text-xs font-medium text-slate-500 transition hover:text-red-600 disabled:opacity-50"
        >
          <Trash2 className="h-3.5 w-3.5" />
          {isRemoving ? "Removing..." : "Remove photo"}
        </button>
      ) : (
        <div className="h-8" />
      )}
    </div>
  );
}
