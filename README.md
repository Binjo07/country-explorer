# Country Explorer

A React + TypeScript app that fetches 250 countries from a public API and displays them with search, region filtering, and a detail modal.

## Features
- Fetches 250 countries from countries.dev API
- Loading, error, and data states with Retry button
- 250 country cards with name + View button
- View Details opens a modal with flag, capital, region, population
- Modal closes on overlay click, Close button, or Escape (optional)
- Search by country name (case-insensitive)
- Filter by region: All / Africa / Americas / Asia / Europe / Oceania
- Search + filter combine (AND)
- Stats: total countries, total population, distinct regions
- Responsive layout

## Tech Stack
React 19, TypeScript, Vite

## Live
[https://country-explorer.pages.dev](https://country-explorer.olatunjiolabinjo55.workers.dev/)

## Getting Started
npm install
npm run dev

## Project Structure
src/
  App.tsx
  App.css
  types/index.ts        Country, RegionFilter
  components/
    Dashboard.tsx       owns countries, loading, error, search, regionFilter, selectedCountry
    CountryList.tsx     renders CountryCards
    CountryCard.tsx     name + View button
    CountryModal.tsx    detail modal
    FilterBar.tsx       search + region buttons
    StatsCard.tsx       totals

## What I Learned
- Async data needs 3 states (loading / error / data) — not 1
- Fetch doesn't throw on HTTP errors — `response.ok` is the guard
- `response.json()` returns `unknown` — cast to your own type
- useEffect callback can't be async — extract `load` or use inner function
- Modal pattern: state in parent (`selectedCountry: Country | null`), card sends intent, modal renders conditionally
- Overlay click closes, content click needs `e.stopPropagation()`
- Derived state: filtered list and stats computed, not stored
