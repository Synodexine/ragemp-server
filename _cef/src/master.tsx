import rpc from "rage-rpc";

import { useEffect } from "react";
import { Outlet, useNavigate } from "react-router";

export const Master = () => {
    const navigate = useNavigate();

    useEffect(() => {
        rpc.register("cef:navigateTo", ({ to, state }: { to: string; state?: any }) => {
            navigate(to, { state });
        });
        rpc.callClient("cef:ready");
    }, []);

    return (
        <div>
            <Outlet />
        </div>
    );
};
