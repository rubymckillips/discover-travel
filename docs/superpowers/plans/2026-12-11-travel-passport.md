# Travel passport and souvenir shop Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Ship Travel passport and souvenir shop as a standalone final-project round.

**Architecture:** Static modules share stable city and stop identifiers. The browser renders the app and stores visitor preferences locally.

**Tech Stack:** HTML, CSS, JavaScript modules, GitHub Pages.

**Spec:** docs/superpowers/specs/2026-12-11-travel-passport-design.md

## Global Constraints

No account or metered API. Keep the original Prague guide accessible. Label itinerary and transit estimates.

## Tasks

- [ ] Create docs/passport.mjs for deduplicated positive point awards, city-specific purchases and avatar state.
- [ ] Add passport and shop views to docs/app.mjs and docs/index.html. Draw the city map and logged modes with the stylesheet and canvas.
- [ ] Verify interaction, persistence and point accounting. Document both rounds in README.md and publish to Pages.
