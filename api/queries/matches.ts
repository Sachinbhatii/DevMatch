import { getDb } from "./connection";
import { matches, swipeActions, messages, reports, profiles } from "@db/schema";
import { eq, and, or, desc } from "drizzle-orm";

export async function findMatchesByUserId(userId: number) {
  const db = getDb();
  return db.query.matches.findMany({
    where: and(
      eq(matches.isActive, true),
      or(eq(matches.user1Id, userId), eq(matches.user2Id, userId))
    ),
    with: {
      user1: { with: { profile: true } },
      user2: { with: { profile: true } },
      messages: { orderBy: desc(messages.createdAt), limit: 1 },
    },
    orderBy: desc(matches.createdAt),
  });
}

export async function findMatchById(matchId: number) {
  const db = getDb();
  return db.query.matches.findFirst({
    where: eq(matches.id, matchId),
    with: {
      user1: { with: { profile: true } },
      user2: { with: { profile: true } },
    },
  });
}

export async function createMatch(user1Id: number, user2Id: number, compatibilityScore: number) {
  const db = getDb();
  const minId = Math.min(user1Id, user2Id);
  const maxId = Math.max(user1Id, user2Id);

  const existing = await db.query.matches.findFirst({
    where: and(eq(matches.user1Id, minId), eq(matches.user2Id, maxId)),
  });

  if (existing) return existing;

  const [{ id }] = await db
    .insert(matches)
    .values({ user1Id: minId, user2Id: maxId, compatibilityScore })
    .$returningId();

  return findMatchById(id);
}

export async function findSwipeActionsByUser(userId: number) {
  const db = getDb();
  return db.query.swipeActions.findMany({
    where: eq(swipeActions.fromUserId, userId),
  });
}

export async function createSwipeAction(fromUserId: number, toUserId: number, action: "like" | "skip") {
  const db = getDb();

  const existing = await db.query.swipeActions.findFirst({
    where: and(eq(swipeActions.fromUserId, fromUserId), eq(swipeActions.toUserId, toUserId)),
  });

  if (existing) return existing;

  const [{ id }] = await db
    .insert(swipeActions)
    .values({ fromUserId, toUserId, action })
    .$returningId();

  const result = await db.query.swipeActions.findFirst({
    where: eq(swipeActions.id, id),
  });

  // Check for mutual like
  if (action === "like") {
    const mutual = await db.query.swipeActions.findFirst({
      where: and(
        eq(swipeActions.fromUserId, toUserId),
        eq(swipeActions.toUserId, fromUserId),
        eq(swipeActions.action, "like")
      ),
    });

    if (mutual) {
      return { ...result, isMatch: true, matchedUserId: toUserId };
    }
  }

  return { ...result, isMatch: false };
}

export async function findMessagesByMatchId(matchId: number) {
  const db = getDb();
  return db.query.messages.findMany({
    where: eq(messages.matchId, matchId),
    with: { sender: { with: { profile: true } } },
    orderBy: desc(messages.createdAt),
    limit: 100,
  });
}

export async function createMessage(data: typeof messages.$inferInsert) {
  const db = getDb();
  const [{ id }] = await db.insert(messages).values(data).$returningId();
  const msg = await db.query.messages.findFirst({
    where: eq(messages.id, id),
    with: { sender: { with: { profile: true } } },
  });
  return msg;
}

export async function markMessagesAsRead(matchId: number, userId: number) {
  const db = getDb();
  await db
    .update(messages)
    .set({ isRead: true })
    .where(and(eq(messages.matchId, matchId), eq(messages.senderId, userId)));
}

export async function createReport(data: typeof reports.$inferInsert) {
  const db = getDb();
  const [{ id }] = await db.insert(reports).values(data).$returningId();
  return db.query.reports.findFirst({
    where: eq(reports.id, id),
    with: { reporter: true, reported: true },
  });
}

export async function findReports() {
  const db = getDb();
  return db.query.reports.findMany({
    with: { reporter: true, reported: true },
    orderBy: desc(reports.createdAt),
  });
}

export async function updateReportStatus(reportId: number, status: "pending" | "resolved" | "dismissed") {
  const db = getDb();
  await db.update(reports).set({ status }).where(eq(reports.id, reportId));
  return db.query.reports.findFirst({
    where: eq(reports.id, reportId),
    with: { reporter: true, reported: true },
  });
}

export async function findAllUsersWithProfiles() {
  const db = getDb();
  return db.query.users.findMany({
    with: { profile: true },
  });
}

export async function toggleUserActive(userId: number, isActive: boolean) {
  const db = getDb();
  await db.update(profiles).set({ isActive }).where(eq(profiles.userId, userId));
  return findProfileByUserId(userId);
}

async function findProfileByUserId(userId: number) {
  const db = getDb();
  return db.query.profiles.findFirst({
    where: eq(profiles.userId, userId),
    with: { user: true },
  });
}
