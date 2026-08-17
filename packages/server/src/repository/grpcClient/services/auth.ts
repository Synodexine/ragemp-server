import { authClient } from "../clients/auth";
import { LoginRequest } from "../generated/auth/LoginRequest";
import { RegisterRequest } from "../generated/auth/RegisterRequest";
import { AuthResponse } from "../generated/auth/AuthResponse";
import { promisifyGrpc } from "../utils"


type SafeAuthResponse = AuthResponse | undefined;


export class AuthServiceRPC {
    static async login(data: LoginRequest): Promise<SafeAuthResponse> {
        return promisifyGrpc(authClient.Login.bind(authClient), data)
    }

    static async register(data: RegisterRequest): Promise<SafeAuthResponse> {
        return promisifyGrpc(authClient.Register.bind(authClient), data);
    }
}