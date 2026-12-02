import { Loader2, FileText, Sparkles } from "lucide-react";

export default function AboutSection({
  isEditing,
  handleGenerateBio,
  isGenerating,
  isSaving,
  bioError,
  editProfile,
  setEditProfile,
  profile,
}) {
  return (
    <section>
      {/* Section Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h3 className="flex items-center gap-2 text-lg font-bold text-slate-900">
          <FileText className="h-5 w-5 text-blue-600" />
          About
        </h3>

        {isEditing && (
          <button
            type="button"
            onClick={handleGenerateBio}
            disabled={isGenerating || isSaving}
            className="flex items-center gap-1.5 rounded-lg border border-blue-100 bg-blue-50 px-3 py-2 text-xs font-semibold text-blue-700 transition hover:border-blue-200 hover:bg-blue-100 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isGenerating ? (
              <>
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
                Writing your bio...
              </>
            ) : (
              <>
                <Sparkles className="h-3.5 w-3.5" />
                Write my bio
              </>
            )}
          </button>
        )}
      </div>

      {/* AI Bio Error */}
      {bioError && (
        <p role="alert" className="mt-2 text-xs font-medium text-red-600">
          {bioError}
        </p>
      )}

      {/* About Content */}
      {isEditing ? (
        <textarea
          value={editProfile.about || ""}
          onChange={(e) =>
            setEditProfile({ ...editProfile, about: e.target.value })
          }
          disabled={isSaving}
          rows={4}
          placeholder="Tell people what you're building, your stack, or what you're looking for..."
          className="mt-4 w-full resize-none rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm leading-6 text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 disabled:opacity-50"
        />
      ) : (
        <p className="mt-3 whitespace-pre-line text-sm leading-7 text-slate-600">
          {profile.about || (
            <span className="italic text-slate-400">
              This developer hasn't added an About section yet.
            </span>
          )}
        </p>
      )}
    </section>
  );
}
