import { ServiceError } from "@grpc/grpc-js";

export function promisifyGrpc<TRequest, TResponse>(
    method: (
        req: TRequest,
        cb: (err: ServiceError | null, res: TResponse) => void
    ) => void,
    request: TRequest
): Promise<TResponse> {
    return new Promise((resolve, reject) => {
        method(request, (err, res) => {
            if (err) reject(err);
            else resolve(res);
        });
    });
}
