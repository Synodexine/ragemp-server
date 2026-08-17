import { PlayerData } from "./types";

class UserRegistry {
    private activeUsers: Map<number, PlayerData> = new Map<number, PlayerData>();

    setUserActive(player: PlayerMp, data: PlayerData) {
        this.activeUsers.set(player.id, data);
    }

    setUserInactive(player: PlayerMp) {
        this.activeUsers.delete(player.id);
    }

    getUserData(player: PlayerMp): PlayerData | undefined {
        return this.activeUsers.get(player.id)
    }
}

export const userRegistry = new UserRegistry();
