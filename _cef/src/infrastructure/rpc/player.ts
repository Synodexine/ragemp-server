import { toast } from "sonner"
import { usePlayerStore } from "@/store/player";
import { onInteractionAvailable, onMoneyChanged, onSetUserData } from "./events";
import { type UserData } from "@/infrastructure/rpc/types";

export function initializePlayerEvents() {
    onMoneyChanged((money) => {
        usePlayerStore.getState().setMoney(money);
    });

    onSetUserData((userData: UserData) => {
        usePlayerStore.getState().setMoney(userData?.money)
        usePlayerStore.getState().setExternalId(userData?.externalId)
    })

    onInteractionAvailable(() => {
        toast.info( "Для взаимодействия нажмите E", {
            duration: 1500,
        });
    });
}