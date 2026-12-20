import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { courseOutcome, displayCourseTitleFor, instructorFor } from "@/lib/course-meta";
import type { Assignment, Course } from "@/lib/semester";

type CourseDetailCardProps = {
  assignments: Assignment[];
  course: Course;
};

function sessionBadgeFor(code: string): { label: string; className: string } | null {
  if (code === "CIS 212") {
    return { label: "1st 8 Weeks", className: "bg-sky-50 text-sky-800 border-sky-200" };
  }
  if (code === "CS 119" || code === "CIS 213" || code === "HEALTH 101" || code === "ASIAN 001") {
    return { label: "2nd 8 Weeks", className: "bg-amber-50 text-amber-800 border-amber-200" };
  }
  return null;
}

export function CourseDetailCard({ assignments, course }: CourseDetailCardProps) {
  const outcome = courseOutcome(course);
  const sessionBadge = sessionBadgeFor(course.code);
  const activeAssignments = assignments.filter((assignment) => assignment.status !== "CANCELLED");
  const completedAssignments = activeAssignments.filter(
    (assignment) =>
      assignment.status === "GRADED" ||
      assignment.canvas_submission_confirmed ||
      assignment.status === "USER_MARKED_SUBMITTED" ||
      assignment.progress_percent === 100
  );

  return (
    <Link
      className="group block w-full rounded-lg border border-slate-200 p-3 text-left transition-all hover:border-slate-400 hover:bg-slate-50 hover:shadow-sm focus:outline-none focus:ring-2 focus:ring-slate-400"
      href={`/courses/${course.id}`}
      prefetch
    >
      <div className="flex items-start justify-between gap-2">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <p className="text-sm font-semibold" style={{ color: course.color }}>
              {course.code}
            </p>
            {sessionBadge ? (
              <span className={`inline-flex rounded border px-1.5 py-0.5 text-[11px] font-semibold ${sessionBadge.className}`}>
                {sessionBadge.label}
              </span>
            ) : null}
          </div>
          <h3 className="mt-1 text-base font-semibold leading-snug">{displayCourseTitleFor(course)}</h3>
        </div>
        <ArrowRight className="mt-1 h-4 w-4 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:text-slate-700" />
      </div>
      <p className="mt-2 text-sm text-slate-600">{instructorFor(course)}</p>
      <p className="mt-1 text-xs font-medium text-slate-500">
        {completedAssignments.length}/{activeAssignments.length} assignments ·
        <span
          className={`ml-1 inline-flex rounded px-1.5 py-0.5 align-middle text-xs font-semibold ${
            outcome !== "In progress" ? "bg-emerald-50 text-emerald-800" : "bg-slate-100 text-slate-700"
          }`}
        >
          {outcome}
        </span>
      </p>
    </Link>
  );
}
