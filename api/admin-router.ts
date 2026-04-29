import { z } from "zod";
import { createRouter, adminQuery, authedQuery } from "./middleware";
import {
  findReports,
  createReport,
  updateReportStatus,
  findAllUsersWithProfiles,
  toggleUserActive,
} from "./queries/matches";

export const adminRouter = createRouter({
  users: adminQuery.query(() => findAllUsersWithProfiles()),

  reports: adminQuery.query(() => findReports()),

  createReport: authedQuery
    .input(
      z.object({
        reportedId: z.number(),
        reason: z.string().min(1).max(255),
        details: z.string().max(2000).optional(),
      })
    )
    .mutation(async ({ ctx, input }) => {
      return createReport({
        ...input,
        reporterId: ctx.user.id,
      });
    }),

  updateReport: adminQuery
    .input(
      z.object({
        reportId: z.number(),
        status: z.enum(["pending", "resolved", "dismissed"]),
      })
    )
    .mutation(async ({ input }) => {
      return updateReportStatus(input.reportId, input.status);
    }),

  toggleUser: adminQuery
    .input(
      z.object({
        userId: z.number(),
        isActive: z.boolean(),
      })
    )
    .mutation(async ({ input }) => {
      return toggleUserActive(input.userId, input.isActive);
    }),
});
