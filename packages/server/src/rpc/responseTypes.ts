export enum RpcResponseTypes {
    SUCCESS = 1,
    OTHER_ERROR = 2,
    DATA_VALIDATION_ERROR = 3,
    BUSINESS_ERROR = 4,
}

export interface RpcResponse<T = unknown> {
    responseType: RpcResponseTypes;
    payload: T;
}
