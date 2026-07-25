import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  notes: defineTable({
    title: v.string(),
    content: v.string(),
    emoji: v.string(),
    colour: v.string(),
    summary: v.string(),
    sentiment: v.string(),
    tag: v.string(),
    timestamp: v.optional(v.number()),
  }).searchIndex("search_notes", {
    searchField: "title",
    filterFields: ["tag", "sentiment"],
  }),
});
