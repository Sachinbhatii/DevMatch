import { z } from "zod";
import { createRouter, authedQuery, publicQuery } from "./middleware";
import {
  findProfileByUserId,
  createProfile,
  updateProfile,
  findProfilesForSwipe,
  findAllActiveProfiles,
  calculateCompatibilityScore,
} from "./queries/profiles";

export const profileRouter = createRouter({
  me: authedQuery.query(async ({ ctx }) => {
    return findProfileByUserId(ctx.user.id);
  }),

  getByUserId: publicQuery
    .input(z.object({ userId: z.number() }))
    .query(async ({ input }) => {
      return findProfileByUserId(input.userId);
    }),

  create: authedQuery
    .input(
      z.object({
        displayName: z.string().min(1).max(255),
        age: z.number().min(18).max(100),
        location: z.string().min(1).max(255),
        bio: z.string().max(2000),
        githubUsername: z.string().max(255),
        techStack: z.array(z.string()).max(20),
        yearsOfExperience: z.number().min(0).max(50),
        interests: z.array(z.string()).max(20),
        lookingFor: z.enum(["serious", "casual", "both"]),
        remotePreference: z.enum(["remote", "onsite", "hybrid", "any"]),
        githubRepos: z.number().optional(),
        githubStars: z.number().optional(),
        githubContributions: z.number().optional(),
        topLanguages: z.array(z.string()).optional(),
        badges: z.array(z.string()).optional(),
      })
    )
    .mutation(async ({ ctx, input }) => {
      const existing = await findProfileByUserId(ctx.user.id);
      if (existing) {
        throw new Error("Profile already exists");
      }
      return createProfile({
        ...input,
        userId: ctx.user.id,
        codeCompatibilityScore: 0,
      });
    }),

  update: authedQuery
    .input(
      z.object({
        displayName: z.string().min(1).max(255).optional(),
        age: z.number().min(18).max(100).optional(),
        location: z.string().min(1).max(255).optional(),
        bio: z.string().max(2000).optional(),
        githubUsername: z.string().max(255).optional(),
        techStack: z.array(z.string()).max(20).optional(),
        yearsOfExperience: z.number().min(0).max(50).optional(),
        interests: z.array(z.string()).max(20).optional(),
        lookingFor: z.enum(["serious", "casual", "both"]).optional(),
        remotePreference: z.enum(["remote", "onsite", "hybrid", "any"]).optional(),
        githubRepos: z.number().optional(),
        githubStars: z.number().optional(),
        githubContributions: z.number().optional(),
        topLanguages: z.array(z.string()).optional(),
        badges: z.array(z.string()).optional(),
      })
    )
    .mutation(async ({ ctx, input }) => {
      return updateProfile(ctx.user.id, input);
    }),

  discover: authedQuery
    .input(
      z.object({
        excludeUserIds: z.array(z.number()).optional(),
        techStack: z.array(z.string()).optional(),
        location: z.string().optional(),
        minExperience: z.number().optional(),
        maxExperience: z.number().optional(),
        remotePreference: z.string().optional(),
      }).optional()
    )
    .query(async ({ ctx, input }) => {
      return findProfilesForSwipe(ctx.user.id, input || {});
    }),

  allActive: publicQuery.query(() => findAllActiveProfiles()),

  compatibility: authedQuery
    .input(z.object({ targetUserId: z.number() }))
    .query(async ({ ctx, input }) => {
      const myProfile = await findProfileByUserId(ctx.user.id);
      const targetProfile = await findProfileByUserId(input.targetUserId);
      if (!myProfile || !targetProfile) return null;
      return calculateCompatibilityScore(myProfile, targetProfile);
    }),
});
