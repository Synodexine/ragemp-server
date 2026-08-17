import rpc from "rage-rpc";

export const closeJobMenu = async () => {
    await rpc.callClient("bus:closeJobMenu");
};

export const jobManualFinish = async () => {
    await rpc.callClient("bus:jobManualFinish");
};

export const selectRoute = async (route: number) => {
    await rpc.callClient("bus:selectRouteButtonClick", route);
};
