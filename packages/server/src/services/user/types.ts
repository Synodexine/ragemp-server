export interface PlayerData {
    externalId: number;
    money: number;
    email: string;
}

export interface AuthResponse {
    success: boolean;
    message: string;
    errorMessage: string;
    playerData: PlayerData;
}

export interface PlayerDataResponse {
    success: boolean;
    errorMessage: string;
    playerData: PlayerData;
}