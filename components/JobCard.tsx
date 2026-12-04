import type { Job } from "@/types/job";
import Link from "next/link";

export function JobCard({ job }: { job: Job }) {
  return (
    <li className="flex items-center justify-between gap-4 rounded-lg border p-4">
      <div>
        <Link href={job.url} target="_blank" rel="noopener noreferrer">
          <h3 className="text-lg font-bold">{job.title}</h3>
          <p className="text-gray-600">{job.company}</p>
          <p className="text-sm text-gray-500">{job.location}</p>
        </Link>
        <p className="text-sm opacity-70">
          {job.company} · {job.location} · Posted {job.postedAt}
        </p>
      </div>
      <span className="rounded-full border px-3 py-1 text-sm font-medium">
        {job.score}% fit
      </span>
    </li>
  );
}
