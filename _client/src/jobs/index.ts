import rpc from "rage-rpc";
import { ROUTES, browser } from "@/browser";


class Jobs {
    constructor() {
        rpc.register("bus:openJobMenu", this.busJobOpenMenu);
        rpc.register("bus:closeJobMenu", this.busJobCloseMenu);
        rpc.register("bus:selectRouteButtonClick", this.selectRouteButtonClick);
        rpc.register("bus:jobStarted", this.busDriverJobStarted);
        rpc.register("bus:jobManualFinish", this.busDriverJobManualFinish);
    }

    busJobOpenMenu = () => {
        browser.enableCursor(true);
        browser.navigateTo({ to: ROUTES.BUS_DRIVER_JOB });
    };

    busJobCloseMenu = () => {
        browser.enableCursor(false);
        browser.navigateTo({ to: ROUTES.HUD });
    };

    selectRouteButtonClick = async (routeId: number) => {
        browser.enableCursor(false);
        browser.navigateTo({ to: ROUTES.HUD });
        await rpc.callServer("bus:selectRoute", { routeId: routeId });
    };

    busDriverJobStarted = () => {
        browser.enableCursor(false);
        browser.navigateTo({ to: ROUTES.HUD });
    };

    busDriverJobManualFinish = async (params: unknown) => {
        browser.enableCursor(false);
        browser.navigateTo({ to: ROUTES.HUD });
        await rpc.callServer("bus:finish");
    };
}

export default new Jobs();
