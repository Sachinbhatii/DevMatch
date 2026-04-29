import { z } from "zod";
import { createRouter, authedQuery } from "./middleware";
import {
  findMatchesByUserId,
  findMatchById,
  createMatch,
} from "./queries/matches";

export const matchRouter = createRouter({
  list: authedQuery.query(async ({ ctx }) => {
    return findMatchesByUserId(ctx.user.id);
  }),

  getById: authedQuery
    .input(z.object({ matchId: z.number() }))
    .query(async ({ input }) => {
      return findMatchById(input.matchId);
    }),

  create: authedQuery
    .input(
      z.object({
        otherUserId: z.number(),
        compatibilityScore: z.number(),
      })
    )
    .mutation(async ({ ctx, input }) => {
      return createMatch(ctx.user.id, input.otherUserId, input.compatibilityScore);
    }),
});
