import "@ragempcommunity/types-server";
import {BaseJob} from "../types";
import {BusDriverJobPayload, BusPlayerState} from "./types";
import {RouteManager} from "./routeManager";
import {BUS_DRIVER_JOB_CONFIG} from "./config";
import {VehicleGarage} from "./vehicleGarage";
import {playerDataService} from "../../user/player"
import {userRegistry} from "../../user"

export class BusDriverJob implements BaseJob<BusDriverJobPayload> {
    config = BUS_DRIVER_JOB_CONFIG;
    private readonly playerStates = new Map<number, BusPlayerState>();
    routeManager: RouteManager;
    vehicleGarage: VehicleGarage;

    constructor() {
        this.routeManager = new RouteManager();
        this.vehicleGarage = new VehicleGarage();
    }

    start(player: PlayerMp, payload: BusDriverJobPayload): void {
        if (this.playerStates.has(player.id)) return;
        const vehicle = this.vehicleGarage.requestVehicle(player);
        if (!vehicle) {
            player.outputChatBox("На данный момент все автобусы заняты. Попробуйте позже.");
            return;
        }

        const route = this.routeManager.getRouteById(payload.routeId);
        if (route !== undefined) {
            const checkpointIndex = 0;
            const checkpointPos = this.routeManager.getNextCheckpointPos(route, checkpointIndex);
            if (checkpointPos) {
                const checkpointInstance = mp.checkpoints.new(2, checkpointPos, 4, {
                    direction: undefined,
                    color: [255, 255, 255, 180],
                    visible: false,
                    dimension: 0,
                });
                checkpointInstance.showFor(player);
                this.playerStates.set(player.id, {
                    route: route,
                    passedCheckpointsCount: 0,
                    checkpointIndex: checkpointIndex,
                    checkpointInstance: checkpointInstance,
                    vehicle: vehicle,
                });
            }
        }
    }

    async onPLayerEnteredCheckpoint(player: PlayerMp, checkpoint: CheckpointMp) {
        const playerState = this.playerStates.get(player.id);
        if (playerState) {
            if (checkpoint !== playerState?.checkpointInstance) return;
            if (player.vehicle !== playerState?.vehicle) return;
            if (player.seat !== 0) return;
            const newCheckpointPosition = this.routeManager.getNextCheckpointPos(playerState.route, playerState.checkpointIndex + 1);
            playerState.passedCheckpointsCount += 1;
            if (newCheckpointPosition) {
                playerState.checkpointInstance.position = newCheckpointPosition;
                playerState.checkpointIndex += 1;
            } else {
                await this.finish(player);
            }
        }
    }

    async finish(player: PlayerMp): Promise<void> {
        const playerState = this.playerStates.get(player.id);
        const user = userRegistry.getUserData(player)
        if (!playerState || !user) return
        if (playerState.vehicle) {
            this.vehicleGarage.releaseVehicle(playerState.vehicle);
        }
        playerState.checkpointInstance.destroy();
        await playerDataService.affectMoney(
            player,
            playerState.passedCheckpointsCount * playerState.route.rewardPerCheckpoint,
        )
        this.playerStates.delete(player.id);
    }

    onRegister(): void {
        mp.events.add("playerEnterCheckpoint", this.onPLayerEnteredCheckpoint.bind(this));
    }
}

export const busDriverJob = new BusDriverJob();
