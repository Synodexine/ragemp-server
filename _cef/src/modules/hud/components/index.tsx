import { usePlayerStore } from "@/store/player.ts";

export const Hud = () => {
    const money = usePlayerStore((state) => state.money);
    const userId = usePlayerStore((state) => state.externalId);


    return (
        <div className="flex h-screen w-screen flex-col items-center justify-center">
            <div className="flex w-full flex-col items-end p-8 text-xl font-semibold text-gray-200 [text-shadow:_1px_1px_0_#000,_-1px_-1px_0_#000,_1px_-1px_0_#000,_-1px_1px_0_#000]">
                <div>id:{userId}</div>
                <div>${money}</div>
            </div>
        </div>
    );
}