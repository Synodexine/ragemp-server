import { z } from "zod";

export const FetchPlayerDataSchema = z.object({
    playerId: z.number(),
});

export type FetchPlayerDataDto = z.infer<typeof FetchPlayerDataSchema>;

export const AffectMoneySchema = z.object({
    player_id: z.number(),
    amount: z.number(),
});

export type AffectMoneyDto = z.infer<typeof AffectMoneySchema>;