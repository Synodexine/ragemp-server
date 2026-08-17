import "@ragempcommunity/types-server"
import { VehicleSpawnPoint } from "../types";

export class VehicleGarage {
    private readonly spawnPoints: VehicleSpawnPoint[] = [
        {
            position: new mp.Vector3(735, -2032.3, 29.29),
            heading: -5,
        },
        {
            position: new mp.Vector3(728.7, -2031.7, 29.29),
            heading: -5,
        },
        {
            position: new mp.Vector3(722.3, -2031.15, 29.29),
            heading: -5,
        },
    ];

    requestVehicle(player: PlayerMp): VehicleMp | undefined {
        let requestedSpawnPoint: VehicleSpawnPoint | undefined = undefined;
        for (let spawnPoint of this.spawnPoints) {
            if (spawnPoint.occupiedBy && mp.vehicles.exists(spawnPoint.occupiedBy) && spawnPoint.occupiedBy.dist(spawnPoint.position) < 5) {
            } else {
                spawnPoint.occupiedBy = undefined;
                requestedSpawnPoint = spawnPoint;
                break;
            }
        }
        if (!requestedSpawnPoint) {
            return;
        }
        requestedSpawnPoint.occupiedBy = mp.vehicles.new(mp.joaat("rentalbus"), requestedSpawnPoint.position, {
            heading: requestedSpawnPoint.heading,
            numberPlate: "BUS",
        });
        return requestedSpawnPoint.occupiedBy;
    }

    releaseVehicle(vehicle: VehicleMp) {
        for (let spawnPoint of this.spawnPoints) {
            if (spawnPoint.occupiedBy === vehicle) {
                spawnPoint.occupiedBy = undefined;
                vehicle.destroy();
            }
        }
    }
}