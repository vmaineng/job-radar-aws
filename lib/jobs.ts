import type {Job} from "@/types/job";

const mockJobs: Job[] = [
  {
    id: "1",
    title: "Junior Software Engineer",
    company: "Example Labs",
    location: "Los Angeles, CA",
    url: "https://example.com/jobs/1",
    score: 87,
    status: "new",
    postedAt: "2026-12-03",
  },
  {
    id: "2",
    title: "Associate Frontend Engineer",
    company: "Sample Co",
    location: "Remote",
    url: "https://example.com/jobs/2",
    score: 92,
    status: "new",
    postedAt: "2026-12-04",
  },
];

export async function getJobs(): Promise<Job[]> { 
    return [...mockJobs].sort((a,b) => b.score - a.score);
}