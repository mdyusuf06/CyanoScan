# CyanoScan — Optical Cyanobacteria Screening & Bloom Forecast Dashboard

CyanoScan is a 2-minute, chemical-free, camera-based screening dashboard for monitoring potentially toxic gas-vesicle-containing cyanobacteria (such as *Microcystis*) in lakes and drinking-water reservoirs.

## Scientific Principle & Honest Scope

- **Core mechanism**: Water flows through a clear optical tube where a short pressure pulse collapses cyanobacterial gas vesicles. A macro camera tracks each particle before and after the pulse—particles with gas vesicles change brightness/contrast and begin to sink (`+Δvz`), whereas harmless green algae and sediment do not.
- **Honest scope**: CyanoScan flags **gas-vesicle-containing cyanobacteria that are potential toxin producers**. Because not every *Microcystis* strain produces toxin, flagged cycles require confirmatory **ELISA** or **LC-MS** testing.
- **Empirical calibration**: The direction and magnitude of the post-pulse brightness shift are measured experimentally on simulants (and later cultured *Microcystis* upon lab approval), never assumed.
- **Future work**: The same optical-motion pipeline extends to weak micro-vibration sensing (e.g., termite laser-speckle chewing detection) as future work.

## Tech Stack

- **Frontend**: React 18, Vite, TypeScript, Tailwind CSS, Radix UI / shadcn-style primitives
- **Charts & Maps**: Recharts, React-Leaflet + Leaflet
- **State & Data**: TanStack Query, Zustand, native WebSocket hook (`useWebSocket`)
- **Animation & Icons**: Framer Motion, Lucide React
- **Mock API**: MSW v2 (REST endpoints + WebSocket `/ws/telemetry` emitting `cycle_result` every 10 seconds)
- **Testing**: Vitest + Testing Library + Playwright

## Folder Structure

```text
CyanoScan/
├── public/
│   ├── favicon.svg
│   └── mockServiceWorker.js
├── src/
│   ├── api/
│   │   ├── client.ts          # Typed REST client & TanStack Query keys
│   │   └── contracts.ts       # REST & WebSocket TypeScript contracts
│   ├── components/
│   │   ├── common/            # StateFeedback (skeletons, errors, offline, badges)
│   │   ├── dashboard/         # ActiveStationBanner, Detections, Featured, Forecast, WaterQuality, Donuts
│   │   ├── layout/            # Floating Sidebar, TopBar, AppLayout
│   │   ├── particles/         # BeforeAfterSlider, Grad-CAM OpticalRender, DetailDrawer
│   │   └── ui/                # Button, Card, Badge, Input, Switch, Skeleton
│   ├── config/
│   │   └── thresholds.ts      # Screening thresholds & accessible risk metadata
│   ├── hooks/
│   │   ├── useStation.ts      # Station selection & dashboard queries/mutations
│   │   └── useWebSocket.ts    # Native WebSocket hook with auto-reconnect
│   ├── lib/
│   │   ├── pdfReport.ts       # Client-side valid PDF 1.4 report builder
│   │   └── utils.ts           # Formatting & CSV export helpers
│   ├── mocks/
│   │   ├── browser.ts         # MSW browser worker
│   │   ├── data.ts            # Realistic multi-station reservoir seed & cycle simulator
│   │   ├── handlers.ts        # REST + WebSocket (10s cycle_result) MSW handlers
│   │   └── server.ts          # MSW Node server for Vitest
│   ├── pages/                 # Dashboard, LiveFeed, Particles, StationsMap, Forecast, Alerts, Reports, Calibration, Help, Settings
│   ├── store/
│   │   └── useAppStore.ts     # Zustand UI, theme, density, WS & threshold state
│   ├── test/                  # Vitest setup & component/hook tests
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
└── e2e/                       # Playwright end-to-end tests
```

## REST & WebSocket Contract

### REST (`/api/v1`)
- `GET /api/v1/stations` — List monitoring stations and buoy GPS tracks
- `PATCH /api/v1/stations/:stationId` — Update station status (`online`/`offline`) or MJPEG stream URL
- `GET /api/v1/stations/:stationId/dashboard` — Full dashboard payload for the selected station
- `POST /api/v1/stations/:stationId/pulse` — Trigger an immediate pressure-pulse cycle
- `GET /api/v1/particles` — Filterable/sortable particle registry (`stationId`, `class`, `search`, `sortBy`, `sortDir`)
- `PATCH /api/v1/particles/:id/confirmation` — Record confirmatory ELISA / LC-MS status
- `GET /api/v1/stations/:stationId/forecast` — 72-hour bloom forecast with driver sensitivity parameters
- `GET /api/v1/alerts` & `POST /api/v1/alerts/:id/acknowledge` — Active screening alerts & acknowledgment
- `GET/PUT /api/v1/alerts/settings` — SMS / Email / Telegram threshold rules
- `GET /api/v1/calibration` & `POST /api/v1/calibration/self-check` — Optical/pressure drift & self-check
- `GET /api/v1/reports` — Timestamped GPS screening audit rows
- `GET/PUT /api/v1/settings` — Thresholds & endpoint settings
- `GET /api/v1/search?q=...` — Global station, cycle ID, and particle search

### WebSocket (`/ws/telemetry`)
- Client sends `{ "type": "subscribe", "stationId": "st-alpha" }` or `{ "type": "ping" }`.
- Server (MSW mock) emits `{ "type": "cycle_result", "data": { stationId, cycleId, timestamp, cellsPerMl, toxicFlaggedCount, nonToxicCount, uncertainCount, toxicFractionPct, modelConfidencePct, pulseSuccessPct, riskLevel, riskScore, newParticle } }` every 10 seconds.

## Commands

```bash
npm install
npm run dev        # Start Vite dev server with MSW active
npm run build      # Typecheck + production bundle
npm run test       # Run Vitest unit & component tests
npm run test:e2e   # Run Playwright end-to-end suite
```

## Deployment

- **Vercel / Netlify**: Build command `npm run build`, output directory `dist`, rewrite all SPA routes to `/index.html`, and copy `public/mockServiceWorker.js` (included in `dist/` automatically by Vite). Set `VITE_API_MODE=live` when connecting to a FastAPI backend.
- **FastAPI Static Serving**: Mount `dist/` via `StaticFiles(directory="dist", html=True)` and serve `/api/v1/*` and `/ws/telemetry` from FastAPI.
