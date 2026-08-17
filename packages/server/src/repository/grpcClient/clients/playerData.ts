import * as grpc from "@grpc/grpc-js";
import path from "path";

import { loadProto } from "../loader";
import { ProtoGrpcType } from "../generated/player_data";

const proto = loadProto<ProtoGrpcType>(path.resolve("_protobuf/player_data.proto"));

export const playerDataClient = new proto.player_data.PlayerDataService(
    process.env.GRPC_BACKEND_URL!, grpc.credentials.createInsecure()
);
