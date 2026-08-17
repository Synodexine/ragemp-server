import { z } from "zod";

export const BusDriverJobStartSchema = z.object({
    routeId: z.number(),
});

export type BusDriverJobStartDto = z.infer<typeof BusDriverJobStartSchema>;
