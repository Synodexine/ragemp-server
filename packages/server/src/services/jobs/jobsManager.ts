import "@ragempcommunity/types-server";
import { BaseJob } from "./types";
import { spawnJobLocation } from "../utils/markerSpawner"
import { BusDriverJobInteractable } from "../jobs/busDriver/config";

export class JobsManager {
    private readonly jobs = new Map<number, BaseJob>();
    register(job: BaseJob) {
        this.jobs.set(job.config.id, job);
        spawnJobLocation(
            job.config.colShapePos,
            job.config.name,
            new BusDriverJobInteractable(),
        )
        job.onRegister();
    }

    getJobById(jobId: number): BaseJob | null {
        return this.jobs.get(jobId) || null;
    }

    start(player: PlayerMp, jobId: number, payload: unknown) {
        const job = this.getJobById(jobId);
        if (!job) return;
        job.start(player, payload);
    }

    finish(player: PlayerMp, jobId: number) {
        const job = this.getJobById(jobId);
        if (!job) return;
        job.finish(player);
    }
}

export const jobsManager = new JobsManager();
