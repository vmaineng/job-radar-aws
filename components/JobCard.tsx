import type { Job } from "@/types/job";
import Link from "next/link";

interface JobCardProps {
  job: Job;
  isTopMatch?: boolean;
}

export function JobCard({ job, isTopMatch = false }: JobCardProps) {
  return (
    <li className="flex items-center justify-between gap-4 rounded-lg border p-4">
      <div>
        {isTopMatch && (
          <p className="text-xs font-semibold uppercase text-green-600">
            Top match
          </p>
        )}
        <h2 className="text-lg font-bold">
          <Link
            href={job.url}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:underline"
          >
            {job.title}
          </Link>
        </h2>
        <p className="text-sm opacity-70">
          {job.company} · {job.location} · Posted {job.postedAt}
        </p>
      </div>
      <span className="shrink-0 rounded-full border px-3 py-1 text-sm font-medium">
        {job.score}% fit
      </span>
    </li>
  );
}
