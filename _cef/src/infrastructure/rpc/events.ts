import rpc from "rage-rpc";
import { type UserData } from "@/infrastructure/rpc/types";

export function onMoneyChanged(callback: (money: number) => void) {
    rpc.register("player:moneyChanged", callback)
}

export function onSetUserData(callback: (userData: UserData) => void) {
    rpc.register("player:setUserData", callback)
}

export function onInteractionAvailable(callback: () => void) {
    rpc.register("interaction:showAvailable", callback)
}
