# KINOVA CLUB Design Plan

## Purpose
Create a premium bilingual subscription landing page for a modern fitness studio that sells gym memberships, personal training, and coaching programs. The page should quickly communicate energy, trust, and exclusivity, then drive users toward membership CTAs.

## Target Users
Busy professionals, ambitious beginners, and serious recreational athletes who want a guided, high-touch fitness experience rather than a generic gym pass.

## Visual Identity
"Urban Kinetic Club": dark editorial athletic atmosphere, diagonal movement, strong contrast, glassy overlays, textured grain, and asymmetric content blocks. The brand should feel more like a members-only training club than a standard fitness template.

## Color System
CSS variables define the theme: ink black and deep graphite foundations, electric cyan and acidic lime as kinetic accents, warm sand for premium warmth, and burnt red for small moments of intensity.

## Typography
English headings use a distinctive condensed display stack via `Bebas Neue`, with refined body copy via `Manrope`. Arabic headings use `Changa`; Arabic body copy uses `IBM Plex Sans Arabic`. Font loading is centralized in CSS so language changes can swap type rhythm cleanly.

## Component Structure
The page is assembled from reusable JavaScript render functions: navbar, hero, partner strip, benefits, programs, process, coaches, pricing, testimonials, FAQ, final CTA, and footer. Repeated UI is driven by arrays inside the translation object.

## i18n / Bilingual Strategy
All visible website copy lives inside a single `translations` object in `script.js`. UI state controls the active language, and the renderer rebuilds the page from translated content whenever the user toggles EN / AR.

## RTL / LTR Strategy
The document `lang` and `dir` attributes switch between `en/ltr` and `ar/rtl`. CSS uses logical properties where useful, direction-aware selectors, and flipped decorative motion cues so navigation, text alignment, cards, pricing, FAQ, and footer adapt naturally.

## Animation Strategy
Use one orchestrated page-load reveal for the hero and navbar, then scroll-triggered reveal classes with IntersectionObserver. Buttons, cards, pricing, FAQ, and program tiles include restrained micro-interactions that support the athletic kinetic identity.

## Responsive Strategy
Mobile-first layout with responsive grids, clamp-based spacing, stable component dimensions, touch-friendly controls, and careful wrapping. Desktop receives larger editorial composition, overlapping hero media, asymmetric program grids, and denser footer/navigation layouts.
