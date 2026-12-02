import { Link } from "react-router-dom";
import { ArrowUpRight, UserPlus } from "lucide-react";
import { BASE_URL } from "../utils/constants";

export default function UserCard({ user, statusText, children }) {
  if (!user) return null;

  const skills = Array.isArray(user.skills) ? user.skills : [];
  const visibleSkills = skills.slice(0, 3);
  const extraSkillsCount = skills.length - visibleSkills.length;

  const fullName = [user.firstName, user.lastName]
    .filter(Boolean)
    .join(" ");

  const initials = `${user.firstName?.[0] || ""}${user.lastName?.[0] || ""}`;

  const profileImage = user.profilePic
    ? user.profilePic.startsWith("http")
      ? user.profilePic
      : `${BASE_URL}${user.profilePic}`
    : null;

  return (
    <article className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-5 transition-all duration-200 hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg hover:shadow-blue-950/5">

      {/* User information */}
      <div className="flex items-center gap-3">
        {profileImage ? (
          <img
            src={profileImage}
            alt={fullName || "Developer"}
            className="h-14 w-14 shrink-0 rounded-full border border-slate-200 object-cover"
          />
        ) : (
          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-blue-50 text-lg font-semibold text-blue-700">
            {initials || "D"}
          </div>
        )}

        <div className="min-w-0 flex-1">
          <h3 className="truncate text-base font-semibold text-slate-900">
            {fullName || "Developer"}
          </h3>

          {statusText && (
            <span className="mt-1 inline-flex items-center gap-1 rounded-full bg-blue-50 px-2 py-1 text-xs font-medium text-blue-700">
              <UserPlus size={12} />
              {statusText}
            </span>
          )}
        </div>
      </div>

      {/* About */}
      <p className="mt-4 min-h-10 line-clamp-2 text-sm leading-5 text-slate-600">
        {user.about || (
          <span className="italic text-slate-400">
            No bio added yet.
          </span>
        )}
      </p>

      {/* Skills */}
      <div className="mt-4 mb-5 flex min-h-7 flex-wrap items-center gap-2">
        {visibleSkills.map((skill) => (
          <span
            key={skill}
            className="rounded-md border border-blue-100 bg-blue-50/70 px-2.5 py-1 text-xs font-medium text-blue-700"
          >
            {skill}
          </span>
        ))}

        {extraSkillsCount > 0 && (
          <span className="text-xs font-medium text-slate-500">
            +{extraSkillsCount} more
          </span>
        )}
      </div>

      {/* Actions */}
      <div className="mt-auto border-t border-slate-100 pt-4">
        <Link
          to={`/user/${user._id}`}
          className="mb-3 inline-flex items-center gap-1 text-sm font-semibold text-blue-600 transition-colors hover:text-blue-800"
        >
          View profile
          <ArrowUpRight size={15} />
        </Link>

        <div className="flex items-center gap-2">
          {children}
        </div>
      </div>
    </article>
  );
}