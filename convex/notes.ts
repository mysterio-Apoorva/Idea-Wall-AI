import { query, mutation } from "./_generated/server";
import { v } from "convex/values";

// List all notes ordered by creation time descending
export const list = query({
  args: {
    search: v.optional(v.string()),
    tag: v.optional(v.string()),
    sentiment: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    let notes = await ctx.db
      .query("notes")
      .order("desc")
      .collect();

    if (args.search) {
      const q = args.search.toLowerCase();
      notes = notes.filter(
        (n) =>
          n.title.toLowerCase().includes(q) ||
          n.content.toLowerCase().includes(q) ||
          n.summary.toLowerCase().includes(q) ||
          n.tag.toLowerCase().includes(q)
      );
    }

    if (args.tag && args.tag !== 'All') {
      notes = notes.filter((n) => n.tag.toLowerCase() === args.tag?.toLowerCase());
    }

    if (args.sentiment && args.sentiment !== 'All') {
      notes = notes.filter((n) => n.sentiment.toLowerCase() === args.sentiment?.toLowerCase());
    }

    return notes;
  },
});

// Create a new note
export const create = mutation({
  args: {
    title: v.string(),
    content: v.string(),
    emoji: v.string(),
    colour: v.string(),
    summary: v.string(),
    sentiment: v.string(),
    tag: v.string(),
  },
  handler: async (ctx, args) => {
    const noteId = await ctx.db.insert("notes", {
      title: args.title,
      content: args.content,
      emoji: args.emoji,
      colour: args.colour,
      summary: args.summary,
      sentiment: args.sentiment,
      tag: args.tag,
      timestamp: Date.now(),
    });
    return noteId;
  },
});

// Update an existing note
export const update = mutation({
  args: {
    id: v.id("notes"),
    title: v.string(),
    content: v.string(),
    emoji: v.string(),
    colour: v.string(),
    summary: v.string(),
    sentiment: v.string(),
    tag: v.string(),
  },
  handler: async (ctx, args) => {
    const { id, ...data } = args;
    await ctx.db.patch(id, {
      ...data,
      timestamp: Date.now(),
    });
  },
});

// Remove a note
export const remove = mutation({
  args: {
    id: v.id("notes"),
  },
  handler: async (ctx, args) => {
    await ctx.db.delete(args.id);
  },
});

// Seed starter notes if wall is fresh
export const seedSampleData = mutation({
  args: {},
  handler: async (ctx) => {
    const existing = await ctx.db.query("notes").take(1);
    if (existing.length > 0) return;

    const samples = [
      {
        title: "Apple-Grade Glassmorphic UI Systems",
        content: "Design a unified component library using backdrop blurs, soft ambient glows, subtle light borders, and spring physics transitions.",
        emoji: "🎨",
        colour: "indigo",
        summary: "Build an Apple-inspired glassmorphism component library.",
        sentiment: "Positive",
        tag: "#Design",
        timestamp: Date.now() - 1000 * 60 * 30,
      },
      {
        title: "Convex Realtime Multi-tab Engine",
        content: "Leverage Convex reactive subscriptions to push micro-updates to all connected browser tabs with zero polling latencies.",
        emoji: "⚡",
        colour: "cyan",
        summary: "Utilize Convex subscriptions for latency-free real-time tab sync.",
        sentiment: "Positive",
        tag: "#Tech",
        timestamp: Date.now() - 1000 * 60 * 120,
      },
      {
        title: "Local AI Summarization & Sentiment Scoring",
        content: "Auto-extract key thesis statements from user notes and classify sentiments into Positive, Neutral, or Negative indicators.",
        emoji: "🧠",
        colour: "fuchsia",
        summary: "Extract thesis statements and score sentiment ratings automatically.",
        sentiment: "Positive",
        tag: "#AI",
        timestamp: Date.now() - 1000 * 60 * 240,
      },
      {
        title: "Weekly Product Focus & Goal Setting",
        content: "Review sprint deliverables, resolve open blockers, and streamline workflow documentation before product launch.",
        emoji: "🚀",
        colour: "emerald",
        summary: "Review deliverables and clear blockers before launch.",
        sentiment: "Neutral",
        tag: "#Productivity",
        timestamp: Date.now() - 1000 * 60 * 360,
      }
    ];

    for (const item of samples) {
      await ctx.db.insert("notes", item);
    }
  },
});
