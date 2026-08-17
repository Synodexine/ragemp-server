import "@ragempcommunity/types-server"
import "../jobs";
import { interactableRegistry } from "../interactable/interactableRegistry";
import { interactableService } from "../interactable/interactableService";
import rpc, { ProcedureListenerInfo } from "rage-rpc";

async function playerEnterColshape(player: PlayerMp, colshape: ColshapeMp): Promise<void> {
    const interactablePlayerEntered = interactableRegistry.get(colshape);
    if (interactablePlayerEntered) {
        await interactableService.setActiveForPlayer(interactablePlayerEntered, player);
    }
}

async function playerExitColshape(player: PlayerMp): Promise<void> {
    await interactableService.setInactiveForPlayer(player);
}

export function initializeInteractables() {
    mp.events.add("playerEnterColshape", playerEnterColshape);
    mp.events.add("playerExitColshape", playerExitColshape);
    rpc.register("interaction:press", async (args: any, info: ProcedureListenerInfo)=> {
        await interactableService.playerOnInteract(info.player as PlayerMp)
    })
}
