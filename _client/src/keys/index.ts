import rpc from "rage-rpc";
import { interactableState } from "@/interactable";
import "@ragempcommunity/types-client";


mp.keys.bind(0x45, true, async () => {
    if (interactableState.isInteractionAvailable) {
        await rpc.callServer("interaction:press");
    }
})