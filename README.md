# cek-resi

Track Indonesian parcel deliveries across couriers through one small, typed API.
One tracking number in, a clean JSON timeline out.

**Live demo:** [cek-resi.romi.my.id](https://cek-resi.romi.my.id) (serves sample data only)

## Features

- **Many couriers**: JNE, J&T, SiCepat, POS Indonesia, Ninja Xpress, Anteraja, Lion Parcel, ID Express, Paxel, SAP Express and more
- **One response shape** for every courier: status, sender, destination and full history
- **Hono + TypeScript**, runs on Node.js or serverless (Vercel)
- **No database, no state**: nothing to configure
- **Demo mode** that serves sample data and never contacts a courier

## Quick start

```bash
git clone https://github.com/Leuthra/cek-resi
cd cek-resi
npm install
npm run dev        # http://localhost:3000
```

Locally the API looks numbers up for real. Set `DEMO_MODE=true` to serve the bundled samples instead.

## API

### `GET /api/track/:number`

```bash
curl http://localhost:3000/api/track/JP0000000001
```

```json
{
  "status": "ok",
  "demo": false,
  "data": {
    "courier": "J&T Express",
    "trackingNumber": "JP0000000001",
    "status": "DELIVERED",
    "shippedAt": "02-12-2026 10:14",
    "sender": "SAMPLE STORE",
    "destination": "BANDUNG",
    "lastUpdate": "Delivered to [Budi | 04-12-2026 13:42 | Bandung]",
    "history": [
      { "time": "02-12-2026 10:14", "description": "Package picked up by courier [Jakarta Timur]" },
      { "time": "04-12-2026 13:42", "description": "Delivered to [Budi | Bandung]" }
    ]
  }
}
```

| Status | Meaning |
| --- | --- |
| `200` | Found |
| `400` | Not a valid tracking number (8–30 letters or digits) |
| `404` | No data for this number (or not a sample number in demo mode) |
| `502` | The tracking source could not be reached |

### `GET /api/samples`

Tracking numbers the demo has sample data for.

### `GET /api`

Service info: name, mode and endpoints.

## Demo mode

| Where | Default | Override |
| --- | --- | --- |
| Vercel | demo (sample data) | `DEMO_MODE=false` |
| Local | live | `DEMO_MODE=true` |

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Local server with reload |
| `npm test` | Parser, signing and route tests |
| `npm run typecheck` | TypeScript check |

## Deploy

Import the repo in Vercel. It is detected as a Hono app (`src/index.ts`), and `public/` is served from the CDN.

## Notes

Live lookups go through [cekresi.com](https://cekresi.com). Use them for personal projects and respect their service.

## License

MIT © Romi Muharom
