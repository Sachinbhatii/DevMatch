import { z } from "zod";
import { createRouter, authedQuery } from "./middleware";
import {
  findMessagesByMatchId,
  createMessage,
  markMessagesAsRead,
} from "./queries/matches";

export const messageRouter = createRouter({
  list: authedQuery
    .input(z.object({ matchId: z.number() }))
    .query(async ({ input }) => {
      return findMessagesByMatchId(input.matchId);
    }),

  create: authedQuery
    .input(
      z.object({
        matchId: z.number(),
        content: z.string().max(2000).optional(),
        codeSnippet: z.string().optional(),
        githubLink: z.string().max(500).optional(),
      })
    )
    .mutation(async ({ ctx, input }) => {
      return createMessage({
        ...input,
        senderId: ctx.user.id,
      });
    }),

  markRead: authedQuery
    .input(z.object({ matchId: z.number(), senderId: z.number() }))
    .mutation(async ({ input }) => {
      await markMessagesAsRead(input.matchId, input.senderId);
      return { success: true };
    }),
});
