import * as grpc from "@grpc/grpc-js";
import path from "path";

import { loadProto } from "../loader";
import { ProtoGrpcType } from "../generated/auth";

const proto = loadProto<ProtoGrpcType>(path.resolve("_protobuf/auth.proto"));


export const authClient = new proto.auth.AuthService(process.env.GRPC_BACKEND_URL!, grpc.credentials.createInsecure());
