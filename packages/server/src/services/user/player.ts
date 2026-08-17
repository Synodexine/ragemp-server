import rpc from "rage-rpc";
import { PlayerDataServiceRPC } from "../../repository/grpcClient/services/playerData";
import { PlayerDataResponse, PlayerData } from "./types";
import { userRegistry } from "./userRegistry";

class PlayerDataService {
    async affectMoney(player: PlayerMp, amount: number): Promise<PlayerDataResponse | undefined> {
        const user = userRegistry.getUserData(player);
        const result = await PlayerDataServiceRPC.affectMoney({
            player_id: user?.externalId,
            amount: amount,
        });
        if (result?.success) {
            await rpc.callClient(player, "player:moneyChanged", (result?.user?.money as number) || 0);
            return {
                success: result?.success || false,
                playerData: {
                    externalId: result?.user?.id || 0,
                    email: result?.user?.email || "",
                    money: (result?.user?.money as number) || 0,
                },
                errorMessage: result?.error_message || "",
            };
        }
    }

    async getUserData(player: PlayerMp): Promise<PlayerDataResponse | undefined> {
        const user = userRegistry.getUserData(player);
        const result = await PlayerDataServiceRPC.getPlayerData({
            player_id: user?.externalId,
        });
        if (result?.success) {
            return {
                success: result.success,
                playerData: {
                    externalId: result?.user?.id || 0,
                    email: result?.user?.email || "",
                    money: (result?.user?.money as number) || 0,
                },
                errorMessage: result.error_message || "",
            };
        }
    }
}

export const playerDataService = new PlayerDataService();
