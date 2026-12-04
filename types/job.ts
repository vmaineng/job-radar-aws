export type JobStatus = "new" | "applied" | "skipped";

export interface Job { 
    id: string;
    title:string;
    company: string;
    location: string;
    url: string;
    score: number;
    status: JobStatus;
    postedAt: string;
}