import rpc, { ProcedureListenerInfo } from "rage-rpc";
import { LoginDto, LoginSchema, RegisterDto, RegisterSchema } from "../../dto/auth.dto";
import { AuthEvents } from "../rpc_events";
import { registerRpc } from "../utils";
import { authService, userRegistry } from "../../services/user";
import { RpcResponse, RpcResponseTypes } from "../responseTypes";

class AuthClient {
    constructor() {
        mp.events.add("playerReady", this.onPlayerReady)
        registerRpc(AuthEvents.LOGIN, LoginSchema, this.login);
        registerRpc(AuthEvents.REGISTER, RegisterSchema, this.register);
    }

    onPlayerReady = async (player: PlayerMp)=> {
        rpc.callClient(player, AuthEvents.START);
    }

    login = async (loginData: LoginDto, info: ProcedureListenerInfo): Promise<RpcResponse> => {
        const loginResult = await authService.login(loginData);
        if (loginResult?.success) {
            const playerMpInstance = info.player as PlayerMp;
            userRegistry.setUserActive(playerMpInstance, loginResult.playerData);
            await rpc.callClient(info.player as rpc.Player, AuthEvents.LOGIN_SUCCESS);
            playerMpInstance.position = new mp.Vector3(740, -2010, 30);
            playerMpInstance.heading = 180
        }
        return {
            responseType: loginResult.success ? RpcResponseTypes.SUCCESS : RpcResponseTypes.BUSINESS_ERROR,
            payload: {
                success: loginResult.success,
            }
        };
    };

    register = async (registerData: RegisterDto, info: ProcedureListenerInfo): Promise<RpcResponse> => {
        const registerResult = await authService.register(registerData);
        return {
            responseType: registerResult.success ? RpcResponseTypes.SUCCESS : RpcResponseTypes.BUSINESS_ERROR,
            payload: registerResult,
        };
    };
}

export const authRpc = new AuthClient();