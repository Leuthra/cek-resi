// The docs page, served at "/" (CSS and JS come from public/assets via the CDN).
export const page = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>cek-resi · Track Indonesian parcels with one API</title>
  <meta name="description" content="A small, typed API that tracks Indonesian parcel deliveries across couriers like JNE, J&T, SiCepat and POS Indonesia." />
  <link rel="stylesheet" href="/assets/docs.css" />
  <style>:root { --accent: #fb923c; }</style>
</head>
<body>
  <main class="wrap">
    <header class="hero">
      <span class="badge">Live demo · sample data</span>
      <h1>cek-resi</h1>
      <p class="tagline">Track Indonesian parcel deliveries across couriers through one small, typed API. One tracking number in, a clean JSON timeline out.</p>
      <div class="actions">
        <a class="btn primary" href="#endpoints-title">Try the API</a>
        <a class="btn" href="https://github.com/Leuthra/cek-resi">View on GitHub</a>
      </div>
    </header>

    <h2>features<span>.</span></h2>
    <div class="features">
      <div class="feature"><b>Many couriers</b><p>JNE, J&amp;T, SiCepat, POS Indonesia, Ninja Xpress, Anteraja, Lion Parcel, ID Express and more.</p></div>
      <div class="feature"><b>One shape</b><p>Every courier answers in the same JSON: status, sender, destination and a full history.</p></div>
      <div class="feature"><b>Hono + TypeScript</b><p>Runs on Node or serverless. No database, no state, nothing to configure.</p></div>
      <div class="feature"><b>Safe demo</b><p>This site serves sample data only and never contacts a courier, so it always works.</p></div>
    </div>

    <h2 id="endpoints-title">endpoints<span>.</span></h2>
    <p class="lead">Demo numbers: <code>JP0000000001</code> (delivered) and <code>CGK0000000002</code> (in transit).</p>
    <div id="endpoints"></div>

    <h2>run it yourself<span>.</span></h2>
    <ol class="steps">
      <li>Clone and install: <code>git clone https://github.com/Leuthra/cek-resi && cd cek-resi && npm install</code></li>
      <li>Start it: <code>npm run dev</code>, then open <code>http://localhost:3000</code>.</li>
      <li>Locally the API looks numbers up for real. Set <code>DEMO_MODE=true</code> to serve samples instead.</li>
    </ol>
    <p class="note">Live lookups go through cekresi.com. Use them for personal projects and respect their service.</p>

    <footer>
      <span>MIT licensed</span>
      <span>Built by <a href="https://romi.my.id">Romi Muharom</a></span>
    </footer>
  </main>
  <script>
    window.DOCS = {
      endpoints: [
        {
          method: "GET", path: "/api/track/:number", open: true,
          summary: "Track a parcel",
          description: "Returns the courier, current status and the full delivery history for a tracking number.",
          params: [{ name: "number", in: "path", example: "JP0000000001", description: "Tracking number (8–30 letters or digits)." }],
        },
        {
          method: "GET", path: "/api/samples",
          summary: "List demo tracking numbers",
          description: "The tracking numbers this demo has sample data for.",
        },
        {
          method: "GET", path: "/api",
          summary: "Service info",
          description: "Name, mode (demo or live) and the available endpoints.",
        },
      ],
    };
  </script>
  <script src="/assets/docs.js"></script>
</body>
</html>
`;
