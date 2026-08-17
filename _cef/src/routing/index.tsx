import { HashRouter, Route, Routes } from "react-router";

import { Master } from "@/master";
import { Auth } from "@/modules/auth/components";
import { Hud } from "@/modules/hud/components";
import { BusDriverJob } from "@/modules/jobs/busDriver/components";

export const Routing = () => {
    return (
        <HashRouter>
            <Routes>
                <Route path="" element={<Master />}>
                    <Route path="/auth" element={<Auth />} />
                    <Route path="/hud" element={<Hud />} />
                    <Route path="/bus-driver-job" element={<BusDriverJob />} />
                </Route>
            </Routes>
        </HashRouter>
    );
};