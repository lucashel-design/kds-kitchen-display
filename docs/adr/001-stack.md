# ADR 1: React, TypeScript and Vite, without a server

## Context
The screen changes all the time: new orders, running timers, bumps and
station filters. The project is a portfolio demo with a fixed deadline
and no login or real POS integration.

## Options
1. Plain HTML and JavaScript: every screen update is written by hand.
2. Next.js: adds a server, routing and SEO that one screen does not need.
3. React + TypeScript + Vite: only the interface, with little setup.

## Decision
Option 3. React redraws the screen when the orders change. TypeScript
catches mistakes such as a misspelled station while coding.

## Consequences
- Simple to run and to deploy on Vercel.
- TypeScript does not check data read back from localStorage.
- Orders live in one browser, so separate tablets do not share them.
  A real kitchen would need a backend.