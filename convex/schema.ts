import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";
import { authTables } from "@convex-dev/auth/server";

const positionValidator = v.object({
  row: v.number(),
  col: v.number(),
});

const pieceValidator = v.object({
  id: v.string(),
  type: v.union(
    v.literal("pawn"),
    v.literal("knight"),
    v.literal("bishop"),
    v.literal("rook"),
    v.literal("queen"),
    v.literal("king"),
  ),
  color: v.union(v.literal("white"), v.literal("black")),
  position: positionValidator,
  branches: v.array(positionValidator),
  branchDepth: v.number(),
});

export default defineSchema({
  ...authTables,
  games: defineTable({
    board: v.array(pieceValidator),
    currentTurn: v.union(v.literal("white"), v.literal("black")),
    status: v.union(
      v.literal("active"),
      v.literal("checkmate"),
      v.literal("draw"),
      v.literal("resigned"),
    ),
    whitePlayer: v.optional(v.id("users")),
    blackPlayer: v.optional(v.id("users")),
    whiteSuperpositionCount: v.number(),
    blackSuperpositionCount: v.number(),
    winner: v.optional(v.union(v.literal("white"), v.literal("black"))),
    moveCount: v.number(),
    seed: v.number(),
  })
    .index("by_whitePlayer", ["whitePlayer"])
    .index("by_blackPlayer", ["blackPlayer"]),
  moves: defineTable({
    gameId: v.id("games"),
    moveNumber: v.number(),
    player: v.union(v.literal("white"), v.literal("black")),
    fromPosition: positionValidator,
    toPosition: positionValidator,
    moveType: v.union(
      v.literal("normal"),
      v.literal("split"),
      v.literal("collapse"),
      v.literal("castle"),
      v.literal("promotion"),
    ),
    branches: v.optional(v.array(positionValidator)),
    collapsedBranchIndex: v.optional(v.number()),
    capturedPieceId: v.optional(v.string()),
    promotionType: v.optional(
      v.union(
        v.literal("knight"),
        v.literal("bishop"),
        v.literal("rook"),
        v.literal("queen"),
      ),
    ),
    isCheck: v.boolean(),
    isCheckmate: v.boolean(),
    seed: v.number(),
  }).index("by_gameId", ["gameId"]),
});
