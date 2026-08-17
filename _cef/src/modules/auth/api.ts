import rpc from "rage-rpc";

export type LoginData = {
    email: string;
    password: string;
};

export type RegisterData = {
    email: string;
    password: string;
    repeatPassword: string;
};

export function login(data: LoginData) {
    return rpc.callServer("auth:login", data);
}

export function register(data: RegisterData) {
    return rpc.callServer("auth:register", data);
}