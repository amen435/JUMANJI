# Jumanji V1 Project Instructions

## Project context

This is an existing React + Vite project for **Jumanji: Welcome to the Jungle (2017)**, developed as an immersive cinematic movie experience for Hack Club Film Tickets.

Preserve the existing architecture, working functionality, and established visual identity. Inspect the relevant code before making changes. Do not rebuild the application from scratch unless explicitly requested.

## Design identity

The design must feel like entering the world of Jumanji:

- Cinematic adventure atmosphere
- Deep jungle greens
- Natural forest shadows
- Warm antique gold
- Aged wood and earthy textures
- Subtle emerald lighting when it serves the scene
- Cinematic photography and meaningful visual storytelling
- Strong editorial typography
- Deliberate composition and balanced content density
- Atmospheric transitions between sections

The current typography system uses Cinzel for cinematic headings and DM Sans for body text and interface elements. Preserve it unless there is a strong design reason to improve it.

## Avoid generic AI-generated UI

Do not introduce generic SaaS, startup, dashboard, portfolio, or AI landing page patterns.

Avoid:

- Unnecessary monospace or terminal-inspired typography
- Generic purple, blue-purple, or neon gradients
- Excessive gradient overlays without a clear visual purpose
- Excessive hover shadows or exaggerated hover scaling
- Glowing borders on every card
- Generic rounded SaaS cards
- Glassmorphism used throughout the interface
- Decorative sparkle, shield, or AI-style icons without a meaningful purpose
- Excessive empty space or oversized padding
- Repetitive centered layouts
- Unnecessary floating elements
- Pill-shaped badges used decoratively
- Repetitive three-card feature sections
- Animations added only to make the page look busy

Every visual element should tell part of the story, clarify location or navigation, improve interaction, or strengthen the cinematic atmosphere. If it serves none of these purposes, do not add it.

## Animation and interaction

Prefer smooth cinematic transitions, natural movement, scroll-based storytelling, subtle depth and parallax, intentional reveals, and meaningful interaction feedback.

Avoid excessive bouncing, constant floating animations, unnecessary hover effects, over-animated buttons, and motion that interferes with navigation or accessibility.

Respect `prefers-reduced-motion` in CSS and JavaScript animations.

## Development workflow

Before implementing a task:

1. Inspect the relevant components, stylesheets, assets, and dependencies.
2. Understand how the feature currently works.
3. Identify dependencies and potential side effects.
4. Explain the proposed changes briefly.
5. Implement only the requested scope.
6. Preserve working features.
7. Test the result in proportion to the change.

Do not rewrite the whole application unnecessarily, introduce libraries without a clear reason, change unrelated files, replace the architecture without approval, or invent missing requirements.

Prefer clean, readable React components and maintainable CSS.

## Collaboration

Explain important technical decisions, list the files being changed, keep code understandable, explain important bugs and their causes, and avoid silently making large architectural changes.

For larger tasks, work in milestones and wait for approval before starting the next milestone.

## Quality check

Before considering UI work complete, verify that it feels like a real cinematic Jumanji adventure, uses intentional composition, preserves the Cinzel and DM Sans typography direction, has purposeful buttons and cards, uses meaningful animation, avoids generic AI-generated patterns, and remains usable on mobile.
