
import { Loader2 } from "lucide-react";

const ProfileActions = ({
  isEditing,
  setIsEditing,
  isSaving,
  handleSave,
  setSaveError,
  profile,
  setEditProfile,
}) => {
  return (
    <>
      {isEditing ? (
        <div className="mt-8 flex flex-col-reverse gap-3 sm:flex-row">
          {/* Cancel */}
          <button
            type="button"
            onClick={() => {
              setIsEditing(false);
              setSaveError(null);
            }}
            disabled={isSaving}
            className="flex-1 rounded-xl border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-50 hover:text-slate-900 disabled:cursor-not-allowed disabled:opacity-50"
          >
            Cancel
          </button>

          {/* Save */}
          <button
            type="button"
            onClick={handleSave}
            disabled={isSaving}
            className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-sm shadow-blue-600/20 transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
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
      ) : (
        <button
          type="button"
          onClick={() => {
            setIsEditing(true);
            setSaveError(null);
            setEditProfile({
              ...profile,
              education: profile.education || [],
              skills: profile.skills || [],
            });
          }}
          className="mt-8 w-full rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-sm shadow-blue-600/20 transition hover:bg-blue-700"
        >
          Edit profile
        </button>
      )}
    </>
  );
};

export default ProfileActions;
