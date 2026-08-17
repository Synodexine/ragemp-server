import "@ragempcommunity/types-server";
import { BaseJobPayload, BaseJobPlayerState } from "../types";

export interface BusDriverJobPayload extends BaseJobPayload {
    routeId: number;
}

export interface BusRoute {
    name: string;
    rewardPerCheckpoint: number;
    checkpoints: Vector3[];
}

export interface BusPlayerState extends BaseJobPlayerState {
    route: BusRoute;
    passedCheckpointsCount: number;
    checkpointIndex: number;
    checkpointInstance: CheckpointMp;
    vehicle: VehicleMp;
}