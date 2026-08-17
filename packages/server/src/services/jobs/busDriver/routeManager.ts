import "@ragempcommunity/types-server"
import {BUS_ROUTES} from "./routes";
import { BusRoute } from "./types";

export class RouteManager {
    getRouteById(routeId: number): BusRoute | undefined {
        return BUS_ROUTES.get(routeId);
    }

    getNextCheckpointPos(route: BusRoute, checkpointIndex: number): Vector3 | null {
        if (checkpointIndex >= route.checkpoints.length) {
            return null;
        }
        return route.checkpoints[checkpointIndex];
    }
}