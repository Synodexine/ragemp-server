import rpc from "rage-rpc";
import "@ragempcommunity/types-client";


export const ROUTES = {
    AUTH: "/auth",
    HUD: "/hud",
    BUS_DRIVER_JOB: "/bus-driver-job",
};

class Browser {
    private url = "package://cef/index.html";
    private browser: BrowserMp;

    private ready = false;
    private queue: (() => void)[] = [];

    constructor() {
        this.browser = mp.browsers.new(this.url);

        mp.gui.chat.show(false);
    }

    getBrowser() {
        return this.browser;
    }

    private execute(action: () => void) {
        if (this.ready) {
            action();
            return;
        }

        this.queue.push(action);
    }

    private flushQueue() {
        while (this.queue.length) {
            this.queue.shift()?.();
        }
    }

    setReady() {
        if (this.ready) return;

        this.ready = true;
        this.flushQueue();
    }

    navigateTo({ to, state }: { to: string; state?: any }) {
        this.execute(() => {
            rpc.callBrowsers("cef:navigateTo", { to, state });
        });
    }

    enableCursor(enable: boolean) {
        mp.gui.cursor.show(enable, enable);
    }
}

export const browser = new Browser()