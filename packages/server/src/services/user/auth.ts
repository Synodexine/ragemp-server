import { LoginDto, RegisterDto } from "../../dto/auth.dto";
import { AuthServiceRPC } from "../../repository/grpcClient/services/auth"
import {AuthResponse} from "./types"


class AuthService {
    async login(loginData: LoginDto): Promise<AuthResponse> {
        const result = await AuthServiceRPC.login(loginData);
        return {
            success: result?.success || false,
            playerData: {
                externalId: result?.user?.id || 0,
                email: result?.user?.email || "",
                money: result?.user?.money as number || 0,
            },
            message: result?.message || "",
            errorMessage: result?.error_message || "",
        };
    }

    async register(registerData: RegisterDto): Promise<AuthResponse> {
        const result = await AuthServiceRPC.register(registerData);
        return {
            success: result?.success || false,
            playerData: {
                externalId: result?.user?.id || 0,
                email: result?.user?.email || "",
                money: (result?.user?.money as number) || 0,
            },
            message: result?.message || "",
            errorMessage: result?.error_message || "",
        };
    }
}

export const authService = new AuthService();