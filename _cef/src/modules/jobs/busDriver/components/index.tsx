import busIllustration from "@/assets/img/bus-illustration.png";
import { Button } from "@/components/ui/button.tsx";
import { closeJobMenu, jobManualFinish, selectRoute } from "@/modules/jobs/busDriver/api.ts";






export const BusDriverJob = () => {
    return (
        <div className="flex h-screen w-full items-center justify-center">
            <div className="flex h-[600px] w-[1024px] flex-col items-center rounded-lg bg-white">
                <button type="button" className="absolute ml-[960px] mt-[20px] text-xl" onClick={closeJobMenu}>
                    ×
                </button>
                <div className="mt-4 text-4xl font-medium">Водитель автобуса</div>
                <div className="mt-[69px] flex items-center justify-center bg-white">
                    <img alt="" src={busIllustration} className="mr-24 w-[628px]"></img>
                    <div className="flex h-[50%] flex-col items-center gap-4">
                        <div className="text-xl">Выберите маршрут</div>
                        <Button onClick={() => selectRoute(1)}>Городской №1</Button>
                        <Button onClick={() => selectRoute(2)}>Городской №2</Button>
                        <Button className="bg-destructive" onClick={() => jobManualFinish()}>
                            Завершить работу
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    );
}