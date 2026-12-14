import * as cheerio from "cheerio";
import cipher from "./vendor/cipher.js";
import type { Tracking } from "./types.js";

const BROWSER =
  "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36";

/** Signs the tracking number the same way cekresi.com's own page does. */
export function signNumber(number: string): string {
  const signed = cipher.MDX.goinstring(
    number,
    cipher.jun.Des.parse("79540e250fdb16afac03e19c46dbdeb3"),
    { ii: cipher.jun.Des.parse("eb2bb9425e81ffa942522e4414e95bd0") },
  ).rabbittext.toString(cipher.jun.Text21);
  return encodeURIComponent(signed);
}

/** The form tokens cekresi.com expects with every lookup. */
async function getFormTokens(number: string) {
  const res = await fetch(`https://cekresi.com/?noresi=${encodeURIComponent(number)}`, {
    headers: { "User-Agent": BROWSER },
  });
  if (!res.ok) throw new Error(`cekresi.com answered ${res.status}`);
  const $ = cheerio.load(await res.text());
  return {
    viewstate: $('input[name="viewstate"]').val() as string | undefined,
    secretKey: $('input[name="secret_key"]').val() as string | undefined,
  };
}

/** Reads the result page into a `Tracking`, or null when nothing was found. */
export function parseResult(html: string): Tracking | null {
  const $ = cheerio.load(html);
  const strong = $(".alert.alert-success strong");
  const cell = (label: string) => $(`td:contains("${label}")`).next().next().text().replace(/\s+/g, " ").trim();
  const history = $("#collapseTwo .table tr")
    .toArray()
    .map((row) => ({
      time: $(row).find("td").eq(0).text().trim(),
      description: $(row).find("td").eq(1).text().trim(),
    }))
    .filter((event) => event.time && event.description && event.time !== "Tanggal");

  const tracking: Tracking = {
    courier: strong.eq(1).text().trim(),
    trackingNumber: strong.eq(2).text().trim(),
    status: $("#status_resi").text().trim(),
    shippedAt: cell("Dikirim tanggal"),
    sender: cell("Dikirim oleh"),
    destination: cell("Dikirim ke"),
    lastUpdate: $("#last_position").text().trim(),
    history,
  };
  return tracking.trackingNumber || history.length ? tracking : null;
}

/** Looks a tracking number up on cekresi.com (live mode only). */
export async function track(number: string): Promise<Tracking | null> {
  const { viewstate, secretKey } = await getFormTokens(number);
  if (!viewstate || !secretKey) throw new Error("cekresi.com changed its page; tokens not found");
  const body = new URLSearchParams({ viewstate, secret_key: secretKey, e: "JET", noresi: number });
  const res = await fetch(
    "https://apa2.cekresi.com/cekresi/resi/initialize.php?ui=dad9643acec71f85853608db54345ada&p=1&w=chfj6h",
    {
      method: "POST",
      headers: {
        "User-Agent": BROWSER,
        "Content-Type": "application/x-www-form-urlencoded; charset=UTF-8",
        Origin: "https://cekresi.com",
        Referer: "https://cekresi.com/",
      },
      // `timers` is already URL-encoded by signNumber.
      body: `${body}&timers=${signNumber(number)}`,
    },
  );
  if (!res.ok) throw new Error(`cekresi.com answered ${res.status}`);
  return parseResult(await res.text());
}
