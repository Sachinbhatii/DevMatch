import {
  mysqlTable,
  mysqlEnum,
  serial,
  varchar,
  text,
  timestamp,
  bigint,
  int,
  json,
  boolean,
} from "drizzle-orm/mysql-core";

export const users = mysqlTable("users", {
  id: serial("id").primaryKey(),
  unionId: varchar("unionId", { length: 255 }).notNull().unique(),
  name: varchar("name", { length: 255 }),
  email: varchar("email", { length: 320 }),
  avatar: text("avatar"),
  role: mysqlEnum("role", ["user", "admin"]).default("user").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt")
    .defaultNow()
    .notNull()
    .$onUpdate(() => new Date()),
  lastSignInAt: timestamp("lastSignInAt").defaultNow().notNull(),
});

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;

export const profiles = mysqlTable("profiles", {
  id: serial("id").primaryKey(),
  userId: bigint("userId", { mode: "number", unsigned: true }).notNull().unique(),
  displayName: varchar("displayName", { length: 255 }),
  age: int("age"),
  location: varchar("location", { length: 255 }),
  bio: text("bio"),
  githubUsername: varchar("githubUsername", { length: 255 }),
  githubAvatar: text("githubAvatar"),
  techStack: json("techStack").$type<string[]>(),
  yearsOfExperience: int("yearsOfExperience"),
  interests: json("interests").$type<string[]>(),
  lookingFor: mysqlEnum("lookingFor", ["serious", "casual", "both"]).default("both"),
  remotePreference: mysqlEnum("remotePreference", ["remote", "onsite", "hybrid", "any"]).default("any"),
  githubRepos: int("githubRepos"),
  githubStars: int("githubStars"),
  githubContributions: int("githubContributions"),
  topLanguages: json("topLanguages").$type<string[]>(),
  badges: json("badges").$type<string[]>(),
  codeCompatibilityScore: int("codeCompatibilityScore"),
  isActive: boolean("isActive").default(true),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt")
    .defaultNow()
    .notNull()
    .$onUpdate(() => new Date()),
});

export type Profile = typeof profiles.$inferSelect;
export type InsertProfile = typeof profiles.$inferInsert;

export const swipeActions = mysqlTable("swipe_actions", {
  id: serial("id").primaryKey(),
  fromUserId: bigint("fromUserId", { mode: "number", unsigned: true }).notNull(),
  toUserId: bigint("toUserId", { mode: "number", unsigned: true }).notNull(),
  action: mysqlEnum("action", ["like", "skip"]).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type SwipeAction = typeof swipeActions.$inferSelect;
export type InsertSwipeAction = typeof swipeActions.$inferInsert;

export const matches = mysqlTable("matches", {
  id: serial("id").primaryKey(),
  user1Id: bigint("user1Id", { mode: "number", unsigned: true }).notNull(),
  user2Id: bigint("user2Id", { mode: "number", unsigned: true }).notNull(),
  compatibilityScore: int("compatibilityScore"),
  isActive: boolean("isActive").default(true),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type Match = typeof matches.$inferSelect;
export type InsertMatch = typeof matches.$inferInsert;

export const messages = mysqlTable("messages", {
  id: serial("id").primaryKey(),
  matchId: bigint("matchId", { mode: "number", unsigned: true }).notNull(),
  senderId: bigint("senderId", { mode: "number", unsigned: true }).notNull(),
  content: text("content"),
  codeSnippet: text("codeSnippet"),
  githubLink: varchar("githubLink", { length: 500 }),
  isRead: boolean("isRead").default(false),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type Message = typeof messages.$inferSelect;
export type InsertMessage = typeof messages.$inferInsert;

export const reports = mysqlTable("reports", {
  id: serial("id").primaryKey(),
  reporterId: bigint("reporterId", { mode: "number", unsigned: true }).notNull(),
  reportedId: bigint("reportedId", { mode: "number", unsigned: true }).notNull(),
  reason: varchar("reason", { length: 255 }).notNull(),
  details: text("details"),
  status: mysqlEnum("status", ["pending", "resolved", "dismissed"]).default("pending").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type Report = typeof reports.$inferSelect;
export type InsertReport = typeof reports.$inferInsert;
