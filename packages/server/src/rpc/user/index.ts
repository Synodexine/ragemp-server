import rpc, { ProcedureListenerInfo } from "rage-rpc";
import { PlayerEvents } from "../rpc_events";
import { RpcResponse, RpcResponseTypes } from "../responseTypes";
import { playerDataService } from "../../services/user/player";

class UserClient {
    constructor() {
        rpc.register(PlayerEvents.REQUIRE_USER_DATA, this.getUserData);
    }

    getUserData = async (params: unknown, info: ProcedureListenerInfo): Promise<RpcResponse> => {
        const result = await playerDataService.getUserData(info.player as PlayerMp);
        if (!result) {
            return {
                responseType: RpcResponseTypes.OTHER_ERROR,
                payload: {},
            };
        }
        return {
            responseType: RpcResponseTypes.SUCCESS,
            payload: result,
        };
    };

}

export const userRpc = new UserClient();
