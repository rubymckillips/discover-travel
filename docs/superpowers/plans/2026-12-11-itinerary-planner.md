# 10-city itinerary planner Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Ship 10-city itinerary planner as a standalone final-project round.

**Architecture:** Static modules share stable city and stop identifiers. The browser renders the app and stores visitor preferences locally.

**Tech Stack:** HTML, CSS, JavaScript modules, GitHub Pages.

**Spec:** docs/superpowers/specs/2026-12-11-itinerary-planner-design.md

## Global Constraints

No account or metered API. Keep the original Prague guide accessible. Label itinerary and transit estimates.

## Tasks

- [ ] Define real stops and stop identifiers in docs/cities.mjs.
- [ ] Implement prompt parsing, scheduling and route comparisons in docs/planner.mjs.
- [ ] Preserve the original guide at docs/prague.html. Create the planner in docs/index.html, docs/app.mjs and docs/style.css.
- [ ] Check all cities, budget bounds, prompt preferences and routing links. Run the site locally.
