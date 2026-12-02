
import { GraduationCap, Trash2 } from "lucide-react";

const EducationSection = ({
  isEditing,
  editProfile,
  setEditProfile,
  isSaving,
  profile,
  updateEducationField,
  removeEducation,
}) => {
  const inputClass =
    "w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 disabled:opacity-50";

  const labelClass =
    "flex flex-col gap-1.5 text-xs font-semibold text-slate-600";

  return (
    <section>
      {/* Section Header */}
      <h3 className="flex items-center gap-2 text-lg font-bold text-slate-900">
        <GraduationCap className="h-5 w-5 text-blue-600" />
        Education
      </h3>

      {isEditing ? (
        <div className="mt-4 space-y-4">
          {(editProfile.education || []).length === 0 && (
            <p className="text-sm text-slate-400 italic">
              No education added yet.
            </p>
          )}

          {(editProfile.education || []).map((edu, index) => (
            <div
              key={edu._id || edu.id || index}
              className="relative rounded-xl border border-slate-200 bg-slate-50 p-4"
            >
              {/* Remove Education */}
              <button
                type="button"
                onClick={() => removeEducation(index)}
                disabled={isSaving}
                aria-label="Remove this education entry"
                className="absolute right-3 top-3 rounded-lg p-1.5 text-slate-400 transition hover:bg-red-50 hover:text-red-600 disabled:opacity-50"
              >
                <Trash2 className="h-4 w-4" />
              </button>

              {/* Degree and Field */}
              <div className="grid grid-cols-1 gap-3 pr-7 sm:grid-cols-2">
                <label className={labelClass}>
                  Degree
                  <input
                    type="text"
                    placeholder="B.Tech"
                    value={edu.degree || ""}
                    onChange={(e) =>
                      updateEducationField(index, "degree", e.target.value)
                    }
                    disabled={isSaving}
                    className={inputClass}
                  />
                </label>

                <label className={labelClass}>
                  Field of study
                  <input
                    type="text"
                    placeholder="Computer Science"
                    value={edu.fieldOfStudy || ""}
                    onChange={(e) =>
                      updateEducationField(
                        index,
                        "fieldOfStudy",
                        e.target.value
                      )
                    }
                    disabled={isSaving}
                    className={inputClass}
                  />
                </label>
              </div>

              {/* Institution */}
              <label className={`${labelClass} mt-3`}>
                Institution
                <input
                  type="text"
                  placeholder="XYZ University"
                  value={edu.institution || ""}
                  onChange={(e) =>
                    updateEducationField(index, "institution", e.target.value)
                  }
                  disabled={isSaving}
                  className={inputClass}
                />
              </label>

              {/* Duration */}
              <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <label className={labelClass}>
                  Start year
                  <input
                    type="text"
                    placeholder="2021"
                    value={edu.startYear || ""}
                    onChange={(e) =>
                      updateEducationField(index, "startYear", e.target.value)
                    }
                    disabled={isSaving}
                    className={inputClass}
                  />
                </label>

                <label className={labelClass}>
                  End year
                  <input
                    type="text"
                    placeholder="2025 or Present"
                    value={edu.endYear || ""}
                    onChange={(e) =>
                      updateEducationField(index, "endYear", e.target.value)
                    }
                    disabled={isSaving}
                    className={inputClass}
                  />
                </label>
              </div>

              {/* Description */}
              <label className={`${labelClass} mt-3`}>
                Description
                <textarea
                  placeholder="Relevant coursework, activities, achievements..."
                  value={edu.description || ""}
                  onChange={(e) =>
                    updateEducationField(index, "description", e.target.value)
                  }
                  disabled={isSaving}
                  rows={3}
                  className={`${inputClass} resize-none`}
                />
              </label>
            </div>
          ))}

          {/* Add Education */}
          <button
            type="button"
            onClick={() =>
              setEditProfile({
                ...editProfile,
                education: [
                  ...(editProfile.education || []),
                  {
                    id: Date.now(),
                    institution: "",
                    degree: "",
                    fieldOfStudy: "",
                    startYear: "",
                    endYear: "",
                    description: "",
                  },
                ],
              })
            }
            disabled={isSaving}
            className="w-full rounded-xl border-2 border-dashed border-slate-200 py-3 text-sm font-semibold text-slate-500 transition hover:border-blue-400 hover:bg-blue-50/50 hover:text-blue-600 disabled:opacity-50"
          >
            + Add education
          </button>
        </div>
      ) : profile.education?.length > 0 ? (
        /* Education Display */
        <div className="mt-5 space-y-5">
          {profile.education.map((edu, index) => (
            <div
              key={edu._id || index}
              className="relative border-l-2 border-blue-200 pl-5"
            >
              <div className="absolute -left-[5px] top-1 h-2 w-2 rounded-full bg-blue-600 ring-4 ring-white" />

              <h4 className="font-semibold leading-6 text-slate-900">
                {edu.degree}
                {edu.fieldOfStudy && `, ${edu.fieldOfStudy}`}
              </h4>

              {edu.institution && (
                <p className="mt-1 text-sm font-medium text-blue-700">
                  {edu.institution}
                </p>
              )}

              {(edu.startYear || edu.endYear) && (
                <p className="mt-1 text-xs font-medium text-slate-400">
                  {edu.startYear || "—"} – {edu.endYear || "Present"}
                </p>
              )}

              {edu.description && (
                <p className="mt-2 whitespace-pre-line text-sm leading-6 text-slate-600">
                  {edu.description}
                </p>
              )}
            </div>
          ))}
        </div>
      ) : (
        <p className="mt-3 text-sm italic text-slate-400">
          No education added yet.
        </p>
      )}
    </section>
  );
};

export default EducationSection;
