import { BusRoute } from "./types";
import "@ragempcommunity/types-server"

export const BUS_ROUTES: Map<number, BusRoute> = new Map([
    [
        1,
        {
            name: "Городской №1",
            rewardPerCheckpoint: 100,
            checkpoints: [
                new mp.Vector3(749, -2020, 28),
                new mp.Vector3(763, -2041, 28),
                new mp.Vector3(793, -2040, 28),
                new mp.Vector3(833, -1778, 28),
                new mp.Vector3(809, -1789, 28),
                new mp.Vector3(778, -1881, 28),
                new mp.Vector3(731, -2010, 28),
            ],
        },
    ],
    [
        2,
        {
            name: "Городской №2",
            rewardPerCheckpoint: 100,
            checkpoints: [
                new mp.Vector3(748, -2020, 28),
            ],
        },
    ],
]);
