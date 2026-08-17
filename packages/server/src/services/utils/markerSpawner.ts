import "@ragempcommunity/types-server"
import { interactableRegistry } from "../interactable/interactableRegistry";
import { Interactable } from "../interactable/types";

export function spawnJobLocation(pos: Vector3, name: string, interactable: Interactable){
    const sphereColShape = mp.colshapes.newSphere(pos.x, pos.y, pos.z, 2);
    mp.markers.new(2, pos, 1, {
        direction: undefined,
        rotation: undefined,
        color: [255,255,255,255],
        visible: true,
        dimension: 0,
    });
    mp.labels.new(name, new mp.Vector3(pos.x, pos.y, pos.z + 1), {
        los: true,
        font: 1,
        drawDistance: 20,
    });
    interactableRegistry.register(sphereColShape, interactable);
}
