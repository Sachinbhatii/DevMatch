import { getDb } from "./connection";
import { profiles } from "@db/schema";
import { eq, and, or, like, notInArray, sql } from "drizzle-orm";

export async function findProfileByUserId(userId: number) {
  const db = getDb();
  const profile = await db.query.profiles.findFirst({
    where: eq(profiles.userId, userId),
    with: { user: true },
  });
  return profile;
}

export async function findProfileById(id: number) {
  const db = getDb();
  const profile = await db.query.profiles.findFirst({
    where: eq(profiles.id, id),
    with: { user: true },
  });
  return profile;
}

export async function createProfile(data: typeof profiles.$inferInsert) {
  const db = getDb();
  const [{ id }] = await db.insert(profiles).values(data).$returningId();
  return findProfileById(id);
}

export async function updateProfile(userId: number, data: Partial<typeof profiles.$inferInsert>) {
  const db = getDb();
  await db.update(profiles).set(data).where(eq(profiles.userId, userId));
  return findProfileByUserId(userId);
}

export async function findProfilesForSwipe(
  userId: number,
  options: {
    excludeUserIds?: number[];
    techStack?: string[];
    location?: string;
    minExperience?: number;
    maxExperience?: number;
    remotePreference?: string;
  } = {}
) {
  const db = getDb();
  const { excludeUserIds = [], techStack, location, minExperience, maxExperience, remotePreference } = options;

  const conditions = [eq(profiles.isActive, true)];

  if (excludeUserIds.length > 0) {
    conditions.push(notInArray(profiles.userId, excludeUserIds));
  }

  // Exclude current user
  conditions.push(sql`${profiles.userId} != ${userId}`);

  if (location) {
    conditions.push(like(profiles.location, `%${location}%`));
  }

  if (minExperience !== undefined) {
    conditions.push(sql`${profiles.yearsOfExperience} >= ${minExperience}`);
  }

  if (maxExperience !== undefined) {
    conditions.push(sql`${profiles.yearsOfExperience} <= ${maxExperience}`);
  }

  if (remotePreference && remotePreference !== "any") {
    const remoteCondition = or(
      eq(profiles.remotePreference, remotePreference as any),
      eq(profiles.remotePreference, "any" as any)
    );
    if (remoteCondition) {
      conditions.push(remoteCondition);
    }
  }

  const results = await db.query.profiles.findMany({
    where: and(...conditions),
    with: { user: true },
    limit: 50,
  });

  // Filter by tech stack overlap in JS if specified
  if (techStack && techStack.length > 0) {
    return results.filter((p) => {
      const profileStack = p.techStack || [];
      return techStack.some((tech) => profileStack.includes(tech));
    });
  }

  return results;
}

export async function findAllActiveProfiles() {
  const db = getDb();
  return db.query.profiles.findMany({
    where: eq(profiles.isActive, true),
    with: { user: true },
  });
}

export async function calculateCompatibilityScore(
  profileA: typeof profiles.$inferSelect,
  profileB: typeof profiles.$inferSelect
): Promise<number> {
  let score = 0;

  // Tech stack overlap (max 40 points)
  const stackA = profileA.techStack || [];
  const stackB = profileB.techStack || [];
  const commonTech = stackA.filter((t) => stackB.includes(t));
  const techScore = Math.min(40, (commonTech.length / Math.max(stackA.length, stackB.length, 1)) * 40);
  score += techScore;

  // Experience compatibility (max 20 points)
  const expDiff = Math.abs((profileA.yearsOfExperience || 0) - (profileB.yearsOfExperience || 0));
  const expScore = Math.max(0, 20 - expDiff * 4);
  score += expScore;

  // Interest overlap (max 25 points)
  const interestsA = profileA.interests || [];
  const interestsB = profileB.interests || [];
  const commonInterests = interestsA.filter((i) => interestsB.includes(i));
  const interestScore = Math.min(25, (commonInterests.length / Math.max(interestsA.length, interestsB.length, 1)) * 25);
  score += interestScore;

  // Remote preference match (max 15 points)
  if (
    profileA.remotePreference === profileB.remotePreference ||
    profileA.remotePreference === "any" ||
    profileB.remotePreference === "any"
  ) {
    score += 15;
  }

  return Math.round(score);
}
