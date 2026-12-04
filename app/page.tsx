import { JobCard } from "@/components/JobCard";
import { getJobs } from "@/lib/jobs";

export default async function Home() {
  const jobs = await getJobs();

  return (
    <main className="mx-auto max-w-3xl p-6">
      <h1 className="mb-6 text-2xl font-bold">Job Radar</h1>
      {jobs.length === 0 ? (
        <p>No jobs yet. Check back after the next run.</p>
      ) : (
        <ul className="space-y-3">
          {jobs.map((job, index) => (
            <JobCard key={job.id} job={job} isTopMatch={index === 0} />
          ))}
        </ul>
      )}
    </main>
  );
}
