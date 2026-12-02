
const PersonalInfo = ({
  isEditing,
  editProfile,
  setEditProfile,
  isSaving,
  profile,
}) => {
  const inputClass =
    "w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 disabled:opacity-50";

  const labelClass =
    "flex flex-col gap-1.5 text-xs font-semibold text-slate-600";

  return (
    <div className="mt-5 text-center">
      {isEditing ? (
        <div className="grid grid-cols-1 gap-3 text-left sm:grid-cols-2">
          <label className={labelClass}>
            First name
            <input
              type="text"
              value={editProfile.firstName || ""}
              onChange={(e) =>
                setEditProfile({
                  ...editProfile,
                  firstName: e.target.value,
                })
              }
              disabled={isSaving}
              className={inputClass}
            />
          </label>

          <label className={labelClass}>
            Last name
            <input
              type="text"
              value={editProfile.lastName || ""}
              onChange={(e) =>
                setEditProfile({
                  ...editProfile,
                  lastName: e.target.value,
                })
              }
              disabled={isSaving}
              className={inputClass}
            />
          </label>
        </div>
      ) : (
        <h2 className="text-2xl font-bold tracking-tight text-slate-900">
          {profile.firstName} {profile.lastName}
        </h2>
      )}

      {isEditing ? (
        <div className="mt-4">
          <input
            type="number"
            value={editProfile.age || ""}
            onChange={(e) =>
              setEditProfile({
                ...editProfile,
                age: e.target.value,
              })
            }
            disabled={isSaving}
            placeholder="Age"
            min="1"
            className="w-32 rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-center text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 disabled:opacity-50"
          />
        </div>
      ) : (
        <p className="mt-2 text-sm text-slate-500">
          {profile.age ? `${profile.age} years old` : "Age not added yet"}
        </p>
      )}
    </div>
  );
};

export default PersonalInfo;
