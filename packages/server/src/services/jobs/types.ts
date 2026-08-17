import "@ragempcommunity/types-server"

export interface BaseJob<TPayload = unknown> {
    config: {
        id: number;
        name: string;
        colShapePos: Vector3;
    };

    start(player: PlayerMp, payload: TPayload): void;
    finish(player: PlayerMp): void;
    onRegister(): void;
}

export interface BaseJobPlayerState {
    vehicle?: VehicleMp;
}

export interface BaseJobPayload {
}

export interface VehicleSpawnPoint {
    position: Vector3;
    heading: number;
    occupiedBy?: VehicleMp;
}
