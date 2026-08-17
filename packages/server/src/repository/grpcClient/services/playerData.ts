import { playerDataClient } from "../clients/playerData";
import { AffectMoneyRequest } from "../generated/player_data/AffectMoneyRequest";
import { GetPlayerDataRequest } from "../generated/player_data/GetPlayerDataRequest";
import { PlayerDataResponse } from "../generated/player_data/PlayerDataResponse";
import { promisifyGrpc } from "../utils";

type SafePlayerDataResponse = PlayerDataResponse | undefined;

export class PlayerDataServiceRPC {
    static async affectMoney(data: AffectMoneyRequest): Promise<SafePlayerDataResponse> {
        return promisifyGrpc(playerDataClient.affectMoney.bind(playerDataClient), data);
    }

    static async getPlayerData(data: GetPlayerDataRequest): Promise<SafePlayerDataResponse> {
        return promisifyGrpc(playerDataClient.getPlayerData.bind(playerDataClient), data);
    }
}
