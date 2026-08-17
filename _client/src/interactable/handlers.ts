import rpc from "rage-rpc";
import { browser } from "@/browser";
import { interactableState } from "@/interactable/index";


rpc.register("interaction:available", async () => {
    interactableState.onInteractionAvailabilityChanged(true);
    await rpc.callBrowser(browser.getBrowser(), "interaction:showAvailable");
});

rpc.register("interaction:unavailable", () => {
    interactableState.onInteractionAvailabilityChanged(false);
});
