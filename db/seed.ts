import { getDb } from "../api/queries/connection";
import { users, profiles, swipeActions, matches, messages } from "./schema";
import { eq } from "drizzle-orm";

const developerSeeds = [
  {
    unionId: "dev_001",
    name: "Alex Chen",
    email: "alex@devmatch.io",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Alex",
    profile: {
      displayName: "Alex Chen",
      age: 28,
      location: "San Francisco, CA",
      bio: "Full-stack developer passionate about React and AI. Love building tools that make developers' lives easier. Active open source contributor.",
      githubUsername: "alexchen_dev",
      techStack: ["React", "TypeScript", "Node.js", "Python", "Tailwind CSS"],
      yearsOfExperience: 6,
      interests: ["AI/ML", "Open Source", "Web Performance", "Design Systems"],
      lookingFor: "serious",
      remotePreference: "hybrid",
      githubRepos: 45,
      githubStars: 1200,
      githubContributions: 2340,
      topLanguages: ["TypeScript", "Python", "Go"],
      badges: ["Open Source Contributor", "Top LeetCoder"],
    },
  },
  {
    unionId: "dev_002",
    name: "Sarah Johnson",
    email: "sarah@devmatch.io",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah",
    profile: {
      displayName: "Sarah Johnson",
      age: 26,
      location: "New York, NY",
      bio: "Backend engineer specializing in distributed systems and cloud architecture. Hackathon enthusiast. Looking for someone to pair program with.",
      githubUsername: "sarahj_backend",
      techStack: ["Go", "Rust", "Kubernetes", "AWS", "PostgreSQL"],
      yearsOfExperience: 4,
      interests: ["Distributed Systems", "Cloud", "DevOps", "Web3"],
      lookingFor: "both",
      remotePreference: "remote",
      githubRepos: 32,
      githubStars: 890,
      githubContributions: 1876,
      topLanguages: ["Go", "Rust", "Shell"],
      badges: ["Hackathon Winner", "Open Source Contributor"],
    },
  },
  {
    unionId: "dev_003",
    name: "Marcus Rivera",
    email: "marcus@devmatch.io",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Marcus",
    profile: {
      displayName: "Marcus Rivera",
      age: 30,
      location: "Austin, TX",
      bio: "Mobile developer turned AI engineer. I build Flutter apps and train neural networks. Coffee addict. Let's debate tabs vs spaces.",
      githubUsername: "marcus_rivera",
      techStack: ["Flutter", "Dart", "Python", "TensorFlow", "Firebase"],
      yearsOfExperience: 7,
      interests: ["AI/ML", "Mobile", "Open Source", "IoT"],
      lookingFor: "casual",
      remotePreference: "onsite",
      githubRepos: 28,
      githubStars: 650,
      githubContributions: 1560,
      topLanguages: ["Dart", "Python", "Swift"],
      badges: ["Top LeetCoder"],
    },
  },
  {
    unionId: "dev_004",
    name: "Emily Zhang",
    email: "emily@devmatch.io",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Emily",
    profile: {
      displayName: "Emily Zhang",
      age: 25,
      location: "Seattle, WA",
      bio: "Frontend wizard with an eye for design. CSS is my superpower. I create accessible, beautiful interfaces. Also into WebGL and creative coding.",
      githubUsername: "emilyzhang_ui",
      techStack: ["React", "Vue", "CSS", "Three.js", "Figma"],
      yearsOfExperience: 3,
      interests: ["UI/UX", "Creative Coding", "Web Performance", "Accessibility"],
      lookingFor: "serious",
      remotePreference: "hybrid",
      githubRepos: 38,
      githubStars: 2100,
      githubContributions: 1980,
      topLanguages: ["JavaScript", "CSS", "GLSL"],
      badges: ["Open Source Contributor", "Hackathon Winner"],
    },
  },
  {
    unionId: "dev_005",
    name: "Jordan Blake",
    email: "jordan@devmatch.io",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Jordan",
    profile: {
      displayName: "Jordan Blake",
      age: 29,
      location: "London, UK",
      bio: "Security-focused developer. I break things so they can't be broken. Blockchain skeptic turned enthusiast. Into functional programming.",
      githubUsername: "jordan_sec",
      techStack: ["Rust", "Haskell", "Solidity", "Python", "C"],
      yearsOfExperience: 8,
      interests: ["Security", "Web3", "Functional Programming", "Cryptography"],
      lookingFor: "both",
      remotePreference: "remote",
      githubRepos: 22,
      githubStars: 3400,
      githubContributions: 2800,
      topLanguages: ["Rust", "Haskell", "Solidity"],
      badges: ["Top LeetCoder", "Open Source Contributor", "Hackathon Winner"],
    },
  },
  {
    unionId: "dev_006",
    name: "Priya Patel",
    email: "priya@devmatch.io",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Priya",
    profile: {
      displayName: "Priya Patel",
      age: 27,
      location: "Toronto, Canada",
      bio: "Data engineer by day, game developer by night. I pipeline petabytes and build indie games. Looking for a co-founder and maybe something more.",
      githubUsername: "priya_data",
      techStack: ["Python", "SQL", "Spark", "Unity", "C#"],
      yearsOfExperience: 5,
      interests: ["Data Engineering", "Game Dev", "AI/ML", "Open Source"],
      lookingFor: "serious",
      remotePreference: "hybrid",
      githubRepos: 41,
      githubStars: 780,
      githubContributions: 1650,
      topLanguages: ["Python", "C#", "SQL"],
      badges: ["Open Source Contributor"],
    },
  },
  {
    unionId: "dev_007",
    name: "Ryan O'Connor",
    email: "ryan@devmatch.io",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Ryan",
    profile: {
      displayName: "Ryan O'Connor",
      age: 24,
      location: "Dublin, Ireland",
      bio: "DevOps enthusiast and cloud architect. I automate everything. Kubernetes is my love language. Always up for a good tech debate.",
      githubUsername: "ryan_devops",
      techStack: ["Kubernetes", "Terraform", "Go", "AWS", "Docker"],
      yearsOfExperience: 2,
      interests: ["DevOps", "Cloud", "SRE", "Open Source"],
      lookingFor: "casual",
      remotePreference: "remote",
      githubRepos: 15,
      githubStars: 420,
      githubContributions: 980,
      topLanguages: ["Go", "YAML", "HCL"],
      badges: ["Hackathon Winner"],
    },
  },
  {
    unionId: "dev_008",
    name: "Nina Kowalski",
    email: "nina@devmatch.io",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Nina",
    profile: {
      displayName: "Nina Kowalski",
      age: 31,
      location: "Berlin, Germany",
      bio: "Systems programmer and language designer. I write compilers for fun. Emacs over Vim, but I won't judge... much. Looking for deep technical conversations.",
      githubUsername: "nina_systems",
      techStack: ["C++", "Rust", "LLVM", "OCaml", "Assembly"],
      yearsOfExperience: 9,
      interests: ["Compilers", "Systems", "Programming Languages", "Low-level"],
      lookingFor: "serious",
      remotePreference: "any",
      githubRepos: 56,
      githubStars: 5600,
      githubContributions: 3200,
      topLanguages: ["C++", "Rust", "OCaml"],
      badges: ["Top LeetCoder", "Open Source Contributor"],
    },
  },
];

export async function seed() {
  const db = getDb();

  for (const dev of developerSeeds) {
    // Check if user exists
    const existing = await db.query.users.findFirst({
      where: eq(users.unionId, dev.unionId),
    });

    if (existing) continue;

    const [{ id: userId }] = await db
      .insert(users)
      .values({
        unionId: dev.unionId,
        name: dev.name,
        email: dev.email,
        avatar: dev.avatar,
      })
      .$returningId();

    await db.insert(profiles).values({
      userId,
      displayName: dev.profile.displayName,
      age: dev.profile.age,
      location: dev.profile.location,
      bio: dev.profile.bio,
      githubUsername: dev.profile.githubUsername,
      techStack: dev.profile.techStack,
      yearsOfExperience: dev.profile.yearsOfExperience,
      interests: dev.profile.interests,
      lookingFor: dev.profile.lookingFor as "serious" | "casual" | "both",
      remotePreference: dev.profile.remotePreference as "remote" | "onsite" | "hybrid" | "any",
      githubRepos: dev.profile.githubRepos,
      githubStars: dev.profile.githubStars,
      githubContributions: dev.profile.githubContributions,
      topLanguages: dev.profile.topLanguages,
      badges: dev.profile.badges,
    });
  }

  // Create some swipe actions and matches for demo
  const allUsers = await db.query.users.findMany();
  const userIds = allUsers.map((u) => u.id);

  // Create some likes between users
  const likePairs = [
    [1, 2], [2, 1], // mutual match
    [1, 4], [4, 1], // mutual match
    [3, 5], [5, 3], // mutual match
    [6, 7], [7, 6], // mutual match
    [1, 3], // one way
    [2, 5], // one way
    [4, 6], // one way
  ];

  for (const [fromId, toId] of likePairs) {
    if (userIds.includes(fromId) && userIds.includes(toId)) {
      const exists = await db.query.swipeActions.findFirst({
        where: (table) =>
          eq(table.fromUserId, fromId) && eq(table.toUserId, toId),
      });
      if (!exists) {
        await db.insert(swipeActions).values({
          fromUserId: fromId,
          toUserId: toId,
          action: "like",
        });
      }
    }
  }

  // Create matches for mutual likes
  const mutualPairs = [
    [1, 2],
    [1, 4],
    [3, 5],
    [6, 7],
  ];

  for (const [u1, u2] of mutualPairs) {
    if (userIds.includes(u1) && userIds.includes(u2)) {
      const exists = await db.query.matches.findFirst({
        where: (table) =>
          (eq(table.user1Id, u1) && eq(table.user2Id, u2)) ||
          (eq(table.user1Id, u2) && eq(table.user2Id, u1)),
      });
      if (!exists) {
        const [{ id: matchId }] = await db
          .insert(matches)
          .values({
            user1Id: Math.min(u1, u2),
            user2Id: Math.max(u1, u2),
            compatibilityScore: 85,
          })
          .$returningId();

        // Add some messages
        await db.insert(messages).values({
          matchId,
          senderId: u1,
          content: "Hey! I saw we both love React. What's your favorite pattern?",
        });

        await db.insert(messages).values({
          matchId,
          senderId: u2,
          content: "Hooks all the way! Custom hooks are the best abstraction.",
        });
      }
    }
  }

  console.log("Seed complete!");
}

seed().catch(console.error);
