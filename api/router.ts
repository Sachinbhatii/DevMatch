import { authRouter } from "./auth-router";
import { profileRouter } from "./profile-router";
import { matchRouter } from "./match-router";
import { swipeRouter } from "./swipe-router";
import { messageRouter } from "./message-router";
import { adminRouter } from "./admin-router";
import { createRouter, publicQuery } from "./middleware";

export const appRouter = createRouter({
  ping: publicQuery.query(() => ({ ok: true, ts: Date.now() })),
  auth: authRouter,
  profile: profileRouter,
  match: matchRouter,
  swipe: swipeRouter,
  message: messageRouter,
  admin: adminRouter,
});

export type AppRouter = typeof appRouter;
