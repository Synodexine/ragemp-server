import "../jobs"
import { jobsManager } from "../jobs/jobsManager"
import { busDriverJob } from "../jobs/busDriver/index"

export function initializeJobs() {
    jobsManager.register(busDriverJob);
}