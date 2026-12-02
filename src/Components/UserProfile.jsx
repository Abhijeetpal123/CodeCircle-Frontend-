
import { useParams } from "react-router-dom";
import {
  FileText,
  Sparkles,
  GraduationCap,
  UserRound,
} from "lucide-react";
import useUserProfile from "../hooks/useUserProfile";

export default function UserProfile() {
  const { userId } = useParams();

  const { user, isLoading, error } = useUserProfile(userId);

  if (isLoading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-slate-50 px-4">
        <div className="w-full max-w-2xl animate-pulse rounded-3xl border border-slate-200 bg-white p-8">
          <div className="mx-auto h-24 w-24 rounded-full bg-slate-200" />
          <div className="mx-auto mt-5 h-6 w-40 rounded-lg bg-slate-200" />
          <div className="mx-auto mt-3 h-4 w-24 rounded-lg bg-slate-100" />
          <div className="mt-10 space-y-4">
            <div className="h-5 w-24 rounded bg-slate-200" />
            <div className="h-4 w-full rounded bg-slate-100" />
            <div className="h-4 w-4/5 rounded bg-slate-100" />
          </div>
        </div>
      </main>
    );
  }

  if (error) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-slate-50 px-4">
        <div className="w-full max-w-md rounded-2xl border border-red-100 bg-white p-8 text-center shadow-sm">
          <p className="font-semibold text-slate-900">
            Unable to load profile
          </p>
          <p className="mt-2 text-sm text-red-600">{error}</p>
        </div>
      </main>
    );
  }

  if (!user) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-slate-50 px-4">
        <div className="text-center">
          <UserRound className="mx-auto h-10 w-10 text-slate-300" />
          <h2 className="mt-3 text-lg font-semibold text-slate-800">
            Profile not found
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            This profile may no longer be available.
          </p>
        </div>
      </main>
    );
  }

  const fullName = `${user.firstName || ""} ${user.lastName || ""}`.trim();

  const initials =
    `${user.firstName?.[0] || ""}${user.lastName?.[0] || ""}`.toUpperCase() ||
    "?";

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-8 sm:py-12">
      <div className="mx-auto max-w-3xl">
        <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
          {/* Profile Header */}
          <div className="h-28 bg-gradient-to-r from-blue-700 via-blue-600 to-indigo-500 sm:h-36" />

          <div className="px-5 pb-8 sm:px-8">
            {/* Avatar */}
            <div className="-mt-14 flex justify-center sm:-mt-16">
              <div className="flex h-28 w-28 items-center justify-center overflow-hidden rounded-full border-4 border-white bg-blue-100 text-3xl font-bold text-blue-700 shadow-md sm:h-32 sm:w-32">
                {user.profilePic ? (
                  <img
                    src={user.profilePic}
                    alt={fullName || "Profile"}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  initials
                )}
              </div>
            </div>

            {/* Name and Basic Information */}
            <div className="mt-4 text-center">
              <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                {fullName || "Unnamed Developer"}
              </h1>

              <p className="mt-2 text-sm text-slate-500">
                {user.age
                  ? `${user.age} years old`
                  : "Age not added yet"}
              </p>
            </div>

            {/* Divider */}
            <div className="my-8 border-t border-slate-100" />

            {/* About */}
            <section>
              <h2 className="flex items-center gap-2 text-lg font-bold text-slate-900">
                <FileText className="h-5 w-5 text-blue-600" />
                About
              </h2>

              <p className="mt-3 whitespace-pre-line text-sm leading-7 text-slate-600">
                {user.about ||
                  "This developer hasn't added an About section yet."}
              </p>
            </section>

            <div className="my-8 border-t border-slate-100" />

            {/* Skills */}
            <section>
              <h2 className="flex items-center gap-2 text-lg font-bold text-slate-900">
                <Sparkles className="h-5 w-5 text-blue-600" />
                Skills
              </h2>

              {user.skills?.length > 0 ? (
                <div className="mt-4 flex flex-wrap gap-2">
                  {user.skills.map((skill, index) => (
                    <span
                      key={`${skill}-${index}`}
                      className="rounded-lg border border-blue-100 bg-blue-50 px-3 py-2 text-sm font-medium text-blue-700"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              ) : (
                <p className="mt-3 text-sm text-slate-400">
                  No skills added yet.
                </p>
              )}
            </section>

            {/* Education */}
            {user.education?.length > 0 && (
              <>
                <div className="my-8 border-t border-slate-100" />

                <section>
                  <h2 className="flex items-center gap-2 text-lg font-bold text-slate-900">
                    <GraduationCap className="h-5 w-5 text-blue-600" />
                    Education
                  </h2>

                  <div className="mt-5 space-y-5">
                    {user.education.map((edu, index) => (
                      <div
                        key={edu._id || index}
                        className="relative border-l-2 border-blue-100 pl-5"
                      >
                        <div className="absolute -left-[5px] top-1 h-2 w-2 rounded-full bg-blue-600 ring-4 ring-blue-50" />

                        <h3 className="font-semibold text-slate-900">
                          {edu.degree}
                          {edu.fieldOfStudy && `, ${edu.fieldOfStudy}`}
                        </h3>

                        {edu.institution && (
                          <p className="mt-1 text-sm font-medium text-blue-700">
                            {edu.institution}
                          </p>
                        )}

                        {(edu.startYear || edu.endYear) && (
                          <p className="mt-1 text-xs text-slate-400">
                            {edu.startYear || "—"} –{" "}
                            {edu.endYear || "Present"}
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
                </section>
              </>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}