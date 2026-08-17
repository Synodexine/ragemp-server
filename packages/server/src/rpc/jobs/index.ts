import rpc, { ProcedureListenerInfo } from "rage-rpc";
import { BusDriverJobStartSchema, BusDriverJobStartDto } from "../../dto/jobs.dto";
import { JobEvents } from "../rpc_events";
import { registerRpc } from "../utils";
import { RpcResponse, RpcResponseTypes } from "../responseTypes";
import { jobsManager } from "../../services/jobs/jobsManager";

class JobsClient {
    constructor() {
        registerRpc(JobEvents.BUS_START, BusDriverJobStartSchema, this.startBusDriver);
        rpc.register(JobEvents.BUS_FINISH, this.finishBusDriver);
    }

    startBusDriver = async (busDriverJobData: BusDriverJobStartDto, info: ProcedureListenerInfo): Promise<RpcResponse> => {
        try {
            jobsManager.start(info.player as PlayerMp, 1, busDriverJobData);
            return {
                responseType: RpcResponseTypes.SUCCESS,
                payload: {
                    success: true,
                },
            };
        } catch (error) {
            return {
                responseType: RpcResponseTypes.BUSINESS_ERROR,
                payload: {
                    success: false,
                },
            };
        }
    };

    finishBusDriver = async (params: unknown, info: ProcedureListenerInfo): Promise<RpcResponse> => {
        jobsManager.finish(info.player as PlayerMp, 1)
        return {
            responseType: RpcResponseTypes.SUCCESS,
            payload: {
                success: true,
            },
        };
    }
}

export const jobsRpc = new JobsClient();
