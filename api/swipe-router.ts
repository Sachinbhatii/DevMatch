import { z } from "zod";
import { createRouter, authedQuery } from "./middleware";
import {
  createSwipeAction,
  findSwipeActionsByUser,
} from "./queries/matches";

export const swipeRouter = createRouter({
  list: authedQuery.query(async ({ ctx }) => {
    return findSwipeActionsByUser(ctx.user.id);
  }),

  create: authedQuery
    .input(
      z.object({
        toUserId: z.number(),
        action: z.enum(["like", "skip"]),
      })
    )
    .mutation(async ({ ctx, input }) => {
      return createSwipeAction(ctx.user.id, input.toUserId, input.action);
    }),
});
