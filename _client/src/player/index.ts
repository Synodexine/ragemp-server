import rpc from "rage-rpc";
import { ROUTES, browser } from "@/browser";


class Player {
    constructor() {
        rpc.register("player:moneyChanged", this.moneyChanged);
    }

    moneyChanged = async (money: number) => {
        await rpc.callBrowser(browser.getBrowser(), "player:moneyChanged", (money));
    };

}

export default new Player();