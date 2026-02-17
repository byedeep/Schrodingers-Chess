# Product Requirements Document (PRD)
## Project: Schrödinger’s Chess

---

## 1. Overview

**Schrödinger’s Chess** is a chess variant where pieces can exist in **quantum superposition**, occupying multiple squares simultaneously. Superpositions collapse probabilistically when interacted with, introducing controlled randomness, bluffing, and probabilistic strategy—while preserving core chess principles.

The goal is to create:
- A **playable, learnable** variant
- With **bounded randomness**
- That remains tactically deep and competitive

---

## 2. Goals & Non-Goals

### Goals
- Preserve classical chess structure (board, turns, checkmate)
- Introduce superposition as a **first-class mechanic**
- Keep the game **finite, readable, and strategic**
- Enable deterministic implementation for online play

### Non-Goals
- Perfect simulation of quantum physics
- Unlimited branching or chaos
- Replacing classical chess
- Real-time gameplay (turn-based only)

---

## 3. Target Users

- Chess players interested in variants
- Strategy game enthusiasts
- Developers / researchers experimenting with probabilistic games
- Online competitive players (later phase)

---

## 4. Core Gameplay Rules

### 4.1 Board & Turn Structure

- Standard 8×8 chessboard
- Turn-based, alternating moves
- White moves first
- Standard chess setup

---

## 5. Quantum Mechanics System

### 5.1 Superposition

- A **single piece** may exist in multiple positions simultaneously
- These positions are called **branches**
- Branches represent *possible locations*, not extra pieces

#### Constraints
- Maximum **2 superpositions per player**
- Maximum **branch depth = 2**
  - Max 4 branches per piece
- Superposition uses **entire turn**

---

### 5.2 Entering Superposition

A player may choose to **split** a piece instead of moving.

Rules:
- Only non-king pieces may split
- The piece must split into **exactly 2 legal squares**
- Both squares must be valid moves for that piece

**Example**
- Knight on g1 → e2 + f3

---

### 5.3 Moving a Superposed Piece

A player may:

**Option A: Collapse & Move**
- Select one branch
- Move normally from that square
- All other branches disappear

**Option B: Split Further**
- Only if branch depth < max
- Each branch splits into two
- Uses full turn

---

## 6. Measurement & Collapse

### 6.1 Capturing a Superposed Piece

When a piece attempts to capture **one branch**:

1. Superposition collapses randomly
2. Outcomes:
   - If collapsed square == targeted square → capture succeeds
   - Else → targeted branch disappears, piece survives

**Probability**
- Uniform across branches  
- 2 branches → 50%  
- 4 branches → 25%

---

### 6.2 Superposed Piece Attacking

If a superposed piece attacks:

1. Collapse happens **before** capture
2. Outcomes:
   - Collapse into attacking branch → capture succeeds
   - Collapse elsewhere → attacking branch vanishes, no capture

This introduces **risk–reward decision making**.

---

## 7. King & Check Rules (Critical)

### 7.1 King Restrictions

- King **cannot** enter superposition
- King **must never be in check from any branch**

### 7.2 Check Definition

A king is in check if:
- **Any branch** of an enemy piece can legally attack the king

### 7.3 Checkmate

Checkmate occurs when:
- No legal move removes check
- Across **all possible collapses**

---

## 8. Win Conditions

- Checkmate
- Resignation
- Timeout (online)
- Optional: draw by repetition / move limit

---

## 9. UX / Visualization Requirements

### Board Display
- Superposed pieces show:
  - Ghosted duplicates
  - Shared piece ID
- Hovering highlights all branches

### Collapse Feedback
- Explicit animation for collapse
- Clear success/failure messaging
- Show probabilities (optional toggle)

---

## 10. Technical Requirements

### Core Engine
- Deterministic game state
- Seeded RNG for reproducibility
- Branch-aware move generation

### Data Model
- One piece → many branches
- Board queries derive state dynamically

### Architecture
- Headless game engine
- UI as a consumer of state
- Serializable game state (for replays)

---

## 11. Edge Cases & Rules Clarifications

- En passant: **disabled**
- Castling: allowed (classical rules)
- Promotion:
  - Promotion collapses superposition
  - New piece is classical
- Pins:
  - If any branch is pinned → piece is pinned

---

## 12. Balance Safeguards

- Branch limits prevent combinatorial explosion
- No superposed king
- Superposition costs full turn
- Attacking with superposition is risky

---

## 13. Future Extensions (Out of Scope)

- Deterministic (player-chosen) collapse mode
- Time-based probability decay
- Fog-of-war variant
- AI / engine analysis mode
- Ranked matchmaking

---

## 14. Success Metrics

- Game length comparable to classical chess
- New players understand rules within 10 minutes
- Average branching ≤ expected limits
- No dominant degenerate strategies

---

## 15. MVP Definition

MVP includes:
- Full ruleset above
- Local 2-player mode
- Text or basic UI
- No AI
- Deterministic replay support

---

## Final Verdict

- **Technically feasible**
- **Strategically deep**
- **Novel but understandable**
- Requires strong UX clarity
- RNG transparency is essential
