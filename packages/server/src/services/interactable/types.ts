export interface Interactable {
    onInteract(player: PlayerMp): Promise<void>;
}
