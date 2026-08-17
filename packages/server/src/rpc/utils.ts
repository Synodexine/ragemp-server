import rpc, { ProcedureListenerInfo } from "rage-rpc";
import { z } from "zod";
import { RpcResponseTypes, RpcResponse } from "./responseTypes";

function registerRpc<T extends z.ZodTypeAny, E extends Record<any, string>, K extends keyof E>(
    eventName: E[K],
    schema: T,
    handler: (data: z.infer<T>, info: ProcedureListenerInfo) => Promise<RpcResponse> | RpcResponse
) {
    rpc.register(eventName, async (rawParams: unknown, info: ProcedureListenerInfo): Promise<RpcResponse> => {
        const result = schema.safeParse(rawParams);
        if (!result.success) {
            const errorMessages = result.error.issues.map((issue) => issue.message);
            return {
                responseType: RpcResponseTypes.DATA_VALIDATION_ERROR,
                payload: {
                    errors: errorMessages,
                },
            };
        }
        return handler(result.data, info);
    });
}

export { registerRpc };
