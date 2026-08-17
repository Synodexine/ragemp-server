import "@ragempcommunity/types-server"
import { Interactable } from "../../interactable/types";
import rpc from "rage-rpc"

export const BUS_DRIVER_JOB_CONFIG = {
    id: 1,
    name: "Водитель автобуса",
    colShapePos: new mp.Vector3(722, -2016.3, 29),
};

export class BusDriverJobInteractable implements Interactable {
    async onInteract(player: PlayerMp): Promise<void> {
        await rpc.callClient(player, "bus:openJobMenu");
    }
}
