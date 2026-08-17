import "@/mock/mp";
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import "./index.css";
import { Routing } from "./routing";
import { initializePlayerEvents } from "@/infrastructure/rpc/player.ts";
import { Toaster } from "@/components/ui/sonner"

initializePlayerEvents();

createRoot(document.getElementById("root")!).render(
    <StrictMode>
        <Routing />
        <Toaster position="bottom-center" expand={true} visibleToasts={1}/>
    </StrictMode>
);

