class InteractableState {
    _isInteractionAvailable: boolean = false;

    get isInteractionAvailable(): boolean {
        return this._isInteractionAvailable;
    }

    set isInteractionAvailable(isInteractionAvailable: boolean) {
        this._isInteractionAvailable = isInteractionAvailable;
    }

    onInteractionAvailabilityChanged(state: boolean) {
        this.isInteractionAvailable = state;
    }
}

export const interactableState: InteractableState = new InteractableState();