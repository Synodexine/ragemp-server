import rpc from "rage-rpc";
import { ROUTES, browser } from "@/browser";


class Auth {
    constructor() {
        rpc.register("auth:start", this.start);
        rpc.register("auth:login_success", this.loginSuccess);
    }

    start = () => {
        browser.enableCursor(true);
        browser.navigateTo({ to: ROUTES.AUTH });
    };

    loginSuccess = async () => {
        const userDataResponse = await rpc.callServer("user:requireData")
        if (userDataResponse?.payload?.success) {
            await rpc.callBrowser(browser.getBrowser(), "player:setUserData", userDataResponse.payload.playerData);
        }
        browser.enableCursor(false);
        browser.navigateTo({ to: ROUTES.HUD });
        mp.gui.chat.show(true);
    };
}

export default new Auth();
