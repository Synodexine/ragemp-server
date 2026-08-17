import "@ragempcommunity/types-server";
import { Interactable } from "./types";

class InteractableRegistry {
    private interactableColshapes = new Map<number, Interactable>();

    register(colShape: ColshapeMp, interactable: Interactable): void {
        this.interactableColshapes.set(colShape.id, interactable);
    }

    get(colShape: ColshapeMp): Interactable | undefined {
        return this.interactableColshapes.get(colShape.id);
    }
}

export const interactableRegistry = new InteractableRegistry();
