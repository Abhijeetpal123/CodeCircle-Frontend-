import { Link } from "react-router-dom";
import { UserPlus, ArrowUpRight } from "lucide-react";
import { BASE_URL } from "../utils/constants";

export default function UserCard({
  user,
  index,
  statusText,
  statusColor = "#2563EB",
  children,
}) {
  if (!user) return null;

  const skills = Array.isArray(user.skills) ? user.skills : [];
  const visibleSkills = skills.slice(0, 3);
  const extraSkillsCount = skills.length - visibleSkills.length;

  return (
    <div className="flex h-full flex-col rounded-xl border border-(--color-border) bg-(--color-surface) p-5 transition-all duration-200 hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg hover:shadow-slate-200/60">
      {/* Profile image */}
      <div className="mb-4 flex items-center gap-3">
        {user.profilePic ? (
          <img
            src={
              user.profilePic.startsWith("http")
                ? user.profilePic
                : `${BASE_URL}${user.profilePic}`
            }
            alt={`${user.firstName} ${user.lastName || ""}`}
            className="h-14 w-14 shrink-0 rounded-full border border-(--color-border) object-cover"
          />
        ) : (
          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-blue-100 text-lg font-semibold text-blue-700">
            {user.firstName?.[0]}
            {user.lastName?.[0]}
          </div>
        )}

        <div className="min-w-0">
          <h3 className="truncate text-base font-semibold text-(--color-text-primary)">
            {user.firstName} {user.lastName}
          </h3>

          {statusText && (
            <span
              className="mt-1 inline-flex items-center gap-1 text-xs font-medium"
              style={{ color: statusColor }}
            >
              <UserPlus size={12} />
              {statusText}
            </span>
          )}
        </div>
      </div>

      {/* About */}
      <p className="mb-4 min-h-10 text-sm leading-5 text-(--color-text-secondary) line-clamp-2">
        {user.about || "This developer hasn't added a bio yet."}
      </p>

      {/* Skills */}
      <div className="mb-5 flex min-h-7 flex-wrap items-center gap-2">
        {visibleSkills.map((skill) => (
          <span
            key={skill}
            className="rounded-md border border-(--color-border) bg-slate-50 px-2 py-1 text-xs font-medium text-slate-600"
          >
            {skill}
          </span>
        ))}

        {extraSkillsCount > 0 && (
          <span className="text-xs font-medium text-(--color-text-muted)">
            +{extraSkillsCount}
          </span>
        )}
      </div>

      {/* Actions */}
      <div className="mt-auto border-t border-(--color-border) pt-3">
        <Link
          to={`/user/${user._id}`}
          className="mb-3 inline-flex items-center gap-1 text-sm font-semibold text-(--color-primary) transition-colors hover:text-(--color-primary-hover)"
        >
          View Profile
          <ArrowUpRight size={15} />
        </Link>

        <div className="flex gap-2">{children}</div>
      </div>
    </div>
  );
}
