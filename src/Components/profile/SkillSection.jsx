import { Sparkles } from "lucide-react";

const SkillsSection = ({
  isEditing,
  editProfile,
  setEditProfile,
  isSaving,
  profile,
}) => {
  return (
    <section>
      {/* Section Header */}
      <h3 className="flex items-center gap-2 text-lg font-bold text-slate-900">
        <Sparkles className="h-5 w-5 text-blue-600" />
        Skills
      </h3>

      {isEditing ? (
        <>
          <input
            type="text"
            value={editProfile.skills?.join(", ") || ""}
            placeholder="React, JavaScript, Node.js"
            onChange={(e) =>
              setEditProfile({
                ...editProfile,
                skills: e.target.value
                  .split(",")
                  .map((skill) => skill.trim()),
              })
            }
            disabled={isSaving}
            className="mt-4 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 disabled:opacity-50"
          />

          <p className="mt-2 text-xs text-slate-400">
            Separate each skill with a comma.
          </p>
        </>
      ) : profile.skills?.length > 0 ? (
        <div className="mt-4 flex flex-wrap gap-2">
          {profile.skills.map((skill) => (
            <span
              key={skill}
              className="rounded-lg border border-blue-100 bg-blue-50 px-3 py-1.5 text-sm font-medium text-blue-700 transition hover:border-blue-200 hover:bg-blue-100"
            >
              {skill}
            </span>
          ))}
        </div>
      ) : (
        <p className="mt-3 text-sm text-slate-400 italic">
          No skills added yet.
        </p>
      )}
    </section>
  );
};

export default SkillsSection;
