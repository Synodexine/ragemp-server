import "@ragempcommunity/types-server";
import rpc from "rage-rpc";
import { Interactable } from "./types";

class InteractableService {
    private activeInteractables = new Map<number, Interactable>();

    async setActiveForPlayer(interactable: Interactable, player: PlayerMp): Promise<void> {
        this.activeInteractables.set(player.id, interactable);
        await rpc.callClient(player, "interaction:available");
    }

    async setInactiveForPlayer(player: PlayerMp): Promise<void> {
        this.activeInteractables.delete(player.id);
        await rpc.callClient(player, "interaction:unavailable");
    }

    async playerOnInteract(player: PlayerMp): Promise<void> {
        const interactable = this.activeInteractables.get(player.id);
        if (interactable) {
            await interactable.onInteract(player);
            this.activeInteractables.delete(player.id);
        }
        return;
    }
}

export const interactableService = new InteractableService();
